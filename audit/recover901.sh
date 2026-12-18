set -u
d=$(mktemp -d /tmp/recover901-XXXX);echo "$d";fail=0
export WORKERS=3 GAMEDUMP=1 MATCHES=random:1 BATCH_PAIR_MS=90000
unset SNAP VARIED
for mode in heur sharp;do timeout 150 env SCENS=fan10241 node sharpbench.mjs compare $mode heur 1 fan >"$d/fan-fan10241-$mode-heur.log" 2>&1||fail=1;done
export MATCHES=random:12 VARIED=1
for n in fan90046 fan90101 fan90105;do
 timeout 450 env SCENS=$n node sharpbench.mjs compare heur heur 1 bal >"$d/bal-$n-heur-heur.log" 2>&1||fail=1
 done
python3 audit/reconcile855.py "$d";tail -n 2 "$d"/fan-*.log;exit $fail
