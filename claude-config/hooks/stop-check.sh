#!/usr/bin/env bash
# Stop hook (cloud sessions only): runs the quick checks (parse, ratchet, boundaries; about a second)
# when code changed since the last passing run. Exit 2 sends Claude back to fix it; after three failures in a row
# it lets the session stop, so a broken check can't stall it. The golden games are run once per batch, not here.
[ "$CLAUDE_CODE_REMOTE" = "true" ] || exit 0
cd /home/user/spawn-bfg 2>/dev/null || exit 0
state="$HOME/.cache/bfg-check"; mkdir -p "$state"
stamp=$( { git rev-parse HEAD; git diff HEAD -- '*.js' '*.mjs'; } 2>/dev/null | sha1sum | cut -c1-16)
[ "$(cat "$state/passed" 2>/dev/null)" = "$stamp" ] && exit 0
if out=$(QUICK=1 tools/check.sh 2>&1); then
  echo "$stamp" > "$state/passed"; rm -f "$state/fails"; exit 0
fi
n=$(( $(cat "$state/fails" 2>/dev/null || echo 0) + 1 )); echo $n > "$state/fails"
if [ $n -ge 3 ]; then rm -f "$state/fails"; echo "Quick checks still failing after 3 tries; stopping anyway. Say so in the reply." >&2; exit 0; fi
{ echo "Quick checks failed (try $n of 3). Fix this before finishing:"; printf '%s\n' "$out"; } >&2
exit 2
