# Only on a completed, current study; never merge rows from different rule sets.
set -eu
cmp learned/rules-epoch.mjs ../world/learned/rules-epoch.mjs
export OPP=mix SHARP922=1 BUILD=1 VARIED=1 MODES='std bag init adj' LIMITS='500 750 1000 1500 2000' SCENS=all MATCHES=random:100 WINW=3 WORKERS=4
[ ! -e EXCLUDED.txt ]
test $(wc -l < current.ndjson) -ge 51
node sharpbench.mjs converge current.ndjson >settling.log; tail -6 settling.log
if grep -q '^SETTLED:' settling.log;then
 node sharpbench.mjs progress 100 current.ndjson 100 >progress.log; tail -3 progress.log
 if grep -Eq '"improving"[[:space:]]*:[[:space:]]*false' progress.log;then node sharpbench.mjs holdout 20 current.ndjson >holdout.log;tail -1 holdout.log |cut -c1-180;fi
fi
