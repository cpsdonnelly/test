#!/usr/bin/env bash
# Rebase on main, push, confirm the commit is on main, and print the engine's verdict for this push.
#   tools/push.sh
cd "$(dirname "$0")/.." || exit 1
git pull -q --rebase origin main || { echo "rebase stopped: resolve, then run again" >&2; exit 1; }
want=$(git rev-parse HEAD)
out=$(git push origin HEAD:main 2>&1); code=$?
printf '%s\n' "$out" | grep -E "engine:|rejected|error" | sed 's/^remote: *//' | cut -c1-300
[ $code -eq 0 ] || exit 1
git fetch -q origin main
git merge-base --is-ancestor "$want" origin/main && echo "on main: ${want:0:8}" || { echo "NOT ON MAIN: ${want:0:8}"; exit 1; }
n=$(printf '%s\n' "$out" | grep -oE 'pushes/[0-9]+' | tail -1)
[ -n "$n" ] || exit 0
tf=${SPAWN_TOKEN_FILE:-$HOME/.spawn/token}
tok=${SPAWN_TOKEN:-$(cat "$tf" 2>/dev/null)}
printf 'user = "x:%s"\n' "$tok" | curl -sS -K - "https://git.spawn.co/@thepangaean/battlefleet-heretek-s-tactica/-/$n" \
  | sed 's/<[^>]*>/ /g' | tr -s ' \n' ' ' | grep -oE "engine: read it[^.]{0,40}|error: .{0,200}" | head -2
echo "$n"
