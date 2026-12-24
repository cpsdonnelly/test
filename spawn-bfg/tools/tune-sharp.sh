#!/usr/bin/env bash
# Tune the Hard AI's shared weights, 200,000 games, then compare the result with the live Hard AI on fresh battles.
#   bash tools/tune-sharp.sh <new folder>      run again with the same folder to resume
# Linux only. On Windows, double-click training/Tuning.bat in https://github.com/cpsdonnelly/test (same run).
# WORKERS games at once (default 4, about 400 MB each). The folder keeps its own copy of the game, so later pushes
# to main can't change a run half way.
set -euo pipefail
world=$(cd "$(dirname "$0")/.." && pwd)
run=$(realpath -m "${1:?a new folder for this run, outside the game folder}")
case "$run/" in "$world/"*) echo 'Choose a folder outside the game folder.' >&2; exit 1;; esac
if [ ! -e "$run/src" ]; then
  mkdir -p "$run/part"
  (cd "$world" && tar --exclude=./.git --exclude=./cdn --exclude=node_modules -cf - .) | tar -xf - -C "$run/part"
  mv "$run/part" "$run/src"
fi
cd "$run/src"
exec 9>"$run/lock"; flock -n 9 || { echo 'This run is already going.' >&2; exit 1; }
# Each new run gets its own name, which sets its battles and trial changes, so two runs never repeat each other.
# A run that started without a name keeps going without one.
if [ ! -e "$run/run-name.txt" ] && [ ! -e "$run/ledger" ]; then od -An -N4 -tx1 /dev/urandom | tr -d ' \n' > "$run/run-name.txt"; fi
tag=$(cat "$run/run-name.txt" 2>/dev/null || true)
set -- env -i RUN_TAG="$tag" PATH="$PATH" HOME="${HOME:-/tmp}" SHARP922=1 SCENS=all MATCHES=random:100 WINW=3 VARIED=1 OPP=mix START=hard GOALW=2 NO_CHECKS=1 WORKERS="${WORKERS:-4}"
"$@" PILOT_STAGE=base SNAP="$run/snaps" SNAPRATE=24 node sharpbench.mjs tune "${STEPS:-100}" 5 "$run/ledger" 2>&1 | tee -a "$run/log"
"$@" node audit/settleTest.mjs "$run/ledger" 2>&1 | tee "$run/settled.txt" || true
"$@" node sharpbench.mjs holdout 5 "$run/ledger" 2>&1 | tee "$run/review.txt"
echo "Finished. Read $run/review.txt: adopt says whether the tuned weights beat the live Hard AI."
