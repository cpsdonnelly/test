set -e
if grep -E "await worlds507\(|rollOff\('Planet control'" game.js; then exit 1; fi
grep -q 'await defenceShop(' game.js
grep -q 'await planet504(P,buildPts(builds' game.js
bash audit/combined1276.sh
