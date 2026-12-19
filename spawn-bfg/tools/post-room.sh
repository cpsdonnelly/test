#!/usr/bin/env bash
# Post one line (200 characters or fewer) to the build-room chat. The token is read here and never printed.
#   tools/post-room.sh "Savi: <what changed> <commit>"
text=$1
[ -n "$text" ] || { echo "usage: tools/post-room.sh \"text\"" >&2; exit 2; }
[ ${#text} -le 200 ] || { echo "too long: ${#text} characters (limit 200)" >&2; exit 2; }
tf=${SPAWN_TOKEN_FILE:-$HOME/.spawn/token}
tok=${SPAWN_TOKEN:-$(cat "$tf" 2>/dev/null)}
[ -n "$tok" ] || { echo "no Spawn token: ask thepangaean to press reconnect" >&2; exit 1; }
body=$(TEXT="$text" node -e 'process.stdout.write(JSON.stringify({world:"@thepangaean/battlefleet-heretek-s-tactica",text:process.env.TEXT}))')
printf 'header = "Authorization: Bearer %s"\n' "$tok" | curl -sS -K - -H 'Content-Type: application/json' \
  -d "$body" https://www.spawn.co/api/agent/v1/chat/room | grep -oE '"seq":[0-9]+' || { echo "post failed" >&2; exit 1; }
