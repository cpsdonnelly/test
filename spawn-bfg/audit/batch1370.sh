set -e
rsvg-convert -w 530 atlas/five1370.svg >/tmp/five1370.png
spawn see /tmp/five1370.png
node audit/batch1370.mjs
