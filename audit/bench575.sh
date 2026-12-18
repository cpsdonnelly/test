# Isolated Sharp study. Run after sweep574 passed; no adoption. 51 steps gives the first single window.
set -eu
export OPP=mix SHARP922=1 BUILD=1 VARIED=1 LIMITS='500 750 1000 1500 2000' SCENS=all MATCHES=random:100 WINW=3 WORKERS=4
[ ! -e EXCLUDED.txt ]; test -f muster574.ndjson; test $(wc -l <muster574.ndjson) -eq 3720
FROM=../sharp558/current.ndjson SNAP=snaps node sharpbench.mjs tune 51 5 current.ndjson >>family.log 2>&1 || { tail -10 family.log; exit 1; }
node sharpbench.mjs converge current.ndjson > settle575.log; tail -6 settle575.log
