# Isolated XR study. Both full windows required. No search, no progress or holdout games here.
set -eu
export OPP=mix SHARP922=1 BUILD=1 VARIED=1 MODES='std bag init adj' LIMITS='500 750 1000 1500 2000' SCENS=all MATCHES=random:100 WINW=3 WORKERS=4
[ ! -e EXCLUDED.txt ]; test $(wc -l <muster574.ndjson) -eq 3720
for n in 51 101; do
 FROM=start.ndjson SNAP=snaps node sharpbench.mjs tune $n 5 current.ndjson >>family.log 2>&1 || { tail -10 family.log; exit 1; }
 node sharpbench.mjs converge current.ndjson | tee settle$n.log
done
