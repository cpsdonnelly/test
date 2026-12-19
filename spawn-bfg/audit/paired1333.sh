set -eu
out=$(mktemp -d /tmp/paired1333-XXXXXX);echo "$out"
unset SNAP VARIED SKIP OPPW
export MATCHES=random:20 SCENS='fleet engage clash blockade raid' GAMEDUMP=1 SEARCH=8,4,3,1
WORKERS=6 node sharpbench.mjs compare search sharp 1 core1332 >"$out/search.log" 2>&1 & pid=$!
WORKERS=2 node sharpbench.mjs compare heur heur 1 core1332 >"$out/normal.log" 2>&1
WORKERS=2 node sharpbench.mjs compare sharp heur 1 core1332 >"$out/sharp.log" 2>&1
wait $pid || { tail -c600 "$out/search.log";exit 1; }
python3 audit/results1333.py "$out"
