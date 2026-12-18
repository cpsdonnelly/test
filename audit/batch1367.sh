set -e
rsvg-convert -w 570 atlas/four1367.svg >/tmp/view1367.png
spawn see /tmp/view1367.png
node audit/batch1367.mjs
