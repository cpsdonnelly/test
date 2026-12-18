set -u
d=$(mktemp -d /tmp/fan830-XXXXXX)||exit 1;echo "$d"
export WORKERS=2 GAMEDUMP=1 MATCHES=random:12 VARIED=1 BATCH_PAIR_MS=90000
for n in 10141 10053 10073 10101;do SCENS=fan$n node sharpbench.mjs compare heur heur 1 bal >"$d/bal-fan$n-heur-heur.log" 2>&1 || tail -10 "$d/bal-fan$n-heur-heur.log";done
python audit/flags817.py "$d";grep -h '^heur vs' "$d"/*.log
