set -e
rsvg-convert -w 460 atlas/five1369.svg >/tmp/1369.png
spawn see /tmp/1369.png
node audit/batch1369.mjs
