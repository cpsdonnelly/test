set -e
rsvg-convert -w 690 atlas/trio1368.svg >/tmp/trio1368.png
spawn see /tmp/trio1368.png
node audit/batch1368.mjs
