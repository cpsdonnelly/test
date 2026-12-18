set -u
d=$(mktemp -d /tmp/batch1325.XXXXXX);echo $d;f=0
for file in game.js chronicle.js online.js honours.js sharpbench.mjs;do node --check "$file" || f=1;done
( bash audit/batch1324.sh && node audit/return1325.mjs ) >"$d/core" 2>&1 & core=$!
unset SNAP
WORKERS=3 GAMEDUMP=1 MATCHES=random:1 timeout 900 node sharpbench.mjs review1325 >"$d/pairs" 2>"$d/games" || { tail -c650 "$d/games";f=1; }
node audit/review1325.mjs "$d" || f=1
wait $core || f=1;tail -c1200 "$d/core"
for mind in heur sharp;do WORKERS=4 SCENS=fleet MATCHES=random:20 timeout 95 node sharpbench.mjs compare $mind heur 1 check1325 || f=1;done
exit $f
