set -u
d=$(mktemp -d /tmp/rematch879-XXXX);echo "$d";fail=0
export WORKERS=2 GAMEDUMP=1 MATCHES=random:12 VARIED=1 BATCH_PAIR_MS=90000
for n in fan50051 fan10025 fan10029;do timeout 400 env SCENS=$n node sharpbench.mjs compare heur heur 1 bal >"$d/bal-$n-heur-heur.log" 2>&1 || fail=1;done
python3 audit/reconcile855.py "$d";exit $fail
