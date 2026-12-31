#!/usr/bin/env bash
# One 200,000-game tuning run in a cloud session, saved to its own branch of the private backup every ten minutes.
#   bash cloud-run.sh setup   <game clone> <backup clone> <run folder>            a new run, with its own random battles
#   bash cloud-run.sh play    <run folder>                                        start it, or carry on after a stop
#   bash cloud-run.sh status  <run folder>
#   bash cloud-run.sh update  <game clone> <backup clone> <old run> <new run>     stop an old run, file it under old-version/, set up a new one
#   bash cloud-run.sh stop    <run folder>                                        end it for good and save everything
#   bash cloud-run.sh restore <game clone> <backup clone> <run folder> <branch>   carry on in a new container
# WORKERS=n in front of play sets how many games run at once (default 4, fewer on a small machine).
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
stop() { echo "STOPPED: $*" >&2; exit 1; }
usage() { sed -n 3,8p "$0"; exit 1; }

# The run keeps its own copy of the trainer and the game, so later pushes can't change it half way.
copy_code() { # game clone, game commit, run folder
  mkdir -p "$3/code/spawn-bfg" "$3/code/training"
  git -C "$1" archive "$2" -- . ':!cdn' ':!audit/records' ':!tests/records' | tar -xf - -C "$3/code/spawn-bfg"
  [ -f "$3/code/spawn-bfg/sharpbench.mjs" ] || stop "$1 is not the game"
}

save() { # run folder, minutes a growing file must have been left alone (0 once the run has stopped)
  local d=$1/code/training/runs/tuning b=$1/backup n=0 f line
  mkdir -p "$b/steps" "$b/snaps"
  for f in run-name.txt ledger.ndjson.opp ledger.ndjson.step ledger.ndjson.checks ledger.ndjson.result; do [ ! -f "$d/$f" ] || cp "$d/$f" "$b/"; done
  if [ -f "$d/ledger.ndjson" ]; then
    # only whole lines: one file for each finished update
    while IFS= read -r line; do n=$((n+1)); f=$b/steps/$(printf %03d $n).json.gz; [ -f "$f" ] || printf '%s\n' "$line" | gzip -9 > "$f"; done < "$d/ledger.ndjson"
  fi
  # finished files, and any left behind by a stop
  local old=(-name '*.br' -o -mmin +20); [ "${2:-20}" != 0 ] || old=(-true)
  if [ -d "$d/snaps" ]; then find "$d/snaps" -type f \( "${old[@]}" \) -exec cp --update=none {} "$b/snaps/" \;; fi
  git -C "$b" add -A
  git -C "$b" diff --cached --quiet || git -C "$b" commit -q -m "Run checkpoint: $n updates"
  git -C "$b" push -q -u origin HEAD
}

# play sits in the run's own training folder: end it the way Ctrl+C would, then wait for its last save
halt() {
  for p in /proc/[0-9]*; do if [ "$(readlink "$p/cwd" 2>/dev/null)" = "$1/code/training" ] && tr '\0' ' ' < "$p/cmdline" 2>/dev/null | grep -q 'cloud-run.sh play'; then kill -TERM "${p#/proc/}" 2>/dev/null || true; fi; done
  flock -w 60 "$1/lock" true || stop "the run is still playing. Stop its background task, then run this again."
  flock -w 600 "$1/save.lock" true || stop 'the run is still saving. Run this again in a few minutes.'
}
last_save() { # run folder, name
  save "$1" 0; git -C "$1/backup" fetch -q origin "run-claude-$2"
  [ "$(git -C "$1/backup" rev-parse HEAD)" = "$(git -C "$1/backup" rev-parse FETCH_HEAD)" ] || stop 'the last save did not reach GitHub. Nothing was moved or deleted.'
}

rules_of() { sed -n 's/^export const RULES_EPOCH = \([0-9]*\).*/\1/p' "$1/learned/rules-epoch.mjs"; }

case ${1:-} in
update)
  [ $# = 5 ] || usage
  old=$(realpath "$4") || stop "no run at $4"; new=$(realpath -m "$5"); backup=$(realpath "$3")
  [ -f "$old/code/training/runs/tuning/run-name.txt" ] && [ -d "$old/backup" ] || stop "$old is not a run folder"
  [ ! -e "$new" ] || stop "$new already exists. Choose a new folder."
  was=$(rules_of "$old/code/spawn-bfg"); now=$(rules_of "$2"); [ "${now:-0}" -gt "${was:-0}" ] || stop "the run plays rules version $was and the game clone holds $now. Pull the game first."
  name=$(cat "$old/code/training/runs/tuning/run-name.txt"); filed=$(dirname "$old")/old-version/rules-$was-$name; [ ! -e "$filed" ] || stop "$filed already exists"
  halt "$old"
  printf 'Run %s\nRules version: %s (old)\nStopped: %s, to restart on rules version %s\nIts games still count: tools/pool-saves.mjs drops the ones a later rule change affects.\n' "$name" "$was" "$(date -u +%F)" "$now" > "$old/backup/OLD-VERSION.txt"
  last_save "$old" "$name"
  mkdir -p "$(dirname "$filed")"; mv "$old" "$filed"; git -C "$backup" worktree repair "$filed/backup" >/dev/null
  echo "Run $name is saved and filed in $filed"
  bash "$here/cloud-run.sh" setup "$2" "$3" "$new"; echo "New rules version: $now. Now: play $new";;
stop)
  [ $# = 2 ] || usage
  run=$(realpath "$2") || stop "no run at $2"; d=$run/code/training/runs/tuning; [ -f "$d/run-name.txt" ] && [ -d "$run/backup" ] || stop "$run is not a run folder"
  name=$(cat "$d/run-name.txt"); halt "$run"
  printf 'Run %s\nRules version: %s\nStopped for good: %s, after %s updates. Its games count like any others.\n' "$name" "$(rules_of "$run/code/spawn-bfg")" "$(date -u +%F)" "$(cat "$d/ledger.ndjson" 2>/dev/null | wc -l)" > "$run/backup/STOPPED.txt"
  last_save "$run" "$name"; echo "Run $name is stopped, and everything is on branch run-claude-$name";;
setup)
  [ $# = 4 ] || usage
  run=$(realpath -m "$4"); [ ! -e "$run" ] || stop "$run already exists. Use play to carry on, or choose a new folder."
  commit=$(git -C "$2" rev-parse HEAD); name=$(od -An -N4 -tx1 /dev/urandom | tr -d ' \n')
  copy_code "$2" "$commit" "$run"
  cp "$here/run.mjs" "$run/code/training/"; mkdir -p "$run/code/training/runs/tuning"; printf %s "$name" > "$run/code/training/runs/tuning/run-name.txt"
  git -C "$3" worktree add -q --orphan -b "run-claude-$name" "$run/backup"
  echo "$commit" > "$run/backup/game-commit.txt"; cp "$here/run.mjs" "$run/backup/"; node --version > "$run/backup/node-version.txt"
  save "$run"
  echo "Run $name is ready, on game commit $commit. Branch: run-claude-$name";;
restore)
  [ $# = 5 ] || usage
  run=$(realpath -m "$4"); [ ! -e "$run" ] || stop "$run already exists."
  git -C "$3" fetch -q origin "$5:refs/remotes/origin/$5"; mkdir -p "$run"
  git -C "$3" worktree add -q -B "$5" "$run/backup" "origin/$5"
  b=$run/backup; copy_code "$2" "$(cat "$b/game-commit.txt")" "$run"; cp "$b/run.mjs" "$run/code/training/"
  d=$run/code/training/runs/tuning; mkdir -p "$d/snaps"
  for f in run-name.txt ledger.ndjson.opp ledger.ndjson.step ledger.ndjson.checks ledger.ndjson.result; do [ ! -f "$b/$f" ] || cp "$b/$f" "$d/"; done
  for f in "$b"/steps/*.json.gz; do [ ! -f "$f" ] || gzip -dc "$f" >> "$d/ledger.ndjson"; done
  for f in "$b"/snaps/*; do [ ! -f "$f" ] || cp "$f" "$d/snaps/"; done
  [ "$(node --version)" = "$(cat "$b/node-version.txt")" ] || echo "Note: this run started on Node $(cat "$b/node-version.txt"), and this is $(node --version)."
  echo "Restored $5. Now: play $run";;
play)
  [ $# = 2 ] || usage
  run=$(realpath "$2"); exec 9>"$run/lock"; flock -w 5 9 || stop 'this run is already going.'
  rm -f "$run/finished"
  setsid nohup bash "$here/cloud-run.sh" autosave "$run" >> "$run/backup.log" 2>&1 </dev/null 9>&- &
  cd "$run/code/training"; game=
  # the games get a process group of their own, so stopping this script stops all of them
  trap '[ -z "$game" ] || kill -- "-$game" 2>/dev/null || true' EXIT; trap 'exit 143' TERM INT HUP
  for _ in 1 2 3 4 5; do
    setsid node run.mjs tuning ${WORKERS:+--workers "$WORKERS"} & game=$!
    if wait "$game"; then game=; touch "$run/finished"; echo FINISHED; exit 0; fi
    sleep 30
  done
  stop "it failed five times. See $run/code/training/runs/tuning/log.txt";;
autosave) # started by play: every ten minutes, and once more when the run has stopped for any reason
  run=$2; exec 8>"$run/save.lock"; flock -n 8 || exit 0
  playing=1
  while [ $playing = 1 ]; do
    for _ in $(seq 60); do sleep 10; if flock -n "$run/lock" true; then playing=0; break; fi; done
    save "$run" $((playing*20)) 2>&1 | grep -v 'negotiation\|acknowledgments' || true
    [ "${PIPESTATUS[0]}" = 0 ] || echo "save failed $(date -u +%d-%H:%M)"
  done;;
status)
  [ $# = 2 ] || usage
  run=$(realpath "$2"); d=$run/code/training/runs/tuning
  echo "run $(cat "$d/run-name.txt"): $(cat "$d/ledger.ndjson" 2>/dev/null | wc -l) of 100 updates finished, $(cat "$d/ledger.ndjson.step" 2>/dev/null | wc -l) pairs of games in the current one"
  flock -n "$run/lock" true && echo 'not playing' || echo playing
  [ ! -f "$run/finished" ] || echo finished
  git -C "$run/backup" log -1 --format='last save: %s, %ar'; git -C "$run/backup" status -sb | head -1; tail -2 "$run/backup.log" 2>/dev/null | grep -i fail || true
  tail -1 "$d/ledger.ndjson.checks" 2>/dev/null | cut -c1-600 || true;;
*) usage;;
esac
