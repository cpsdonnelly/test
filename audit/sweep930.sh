set -u
d=$(mktemp -d /tmp/rise930-XXXX);echo "$d";fail=0
for t in practice819 escape920 career151 career565 ranks439 navy383 navy396 chaos461 tau205 service256 service257; do timeout 120 node audit/$t.mjs >"$d/$t" 2>&1 && echo PASS $t || { fail=1;echo FAIL $t;tail -9 "$d/$t"|cut -c1-130; }; done
for p in heur sharp;do timeout 230 env GAMEDUMP=1 MATCHES=random:12 SCENS=fan20111 VARIED=1 WORKERS=3 BATCH_PAIR_MS=45000 node sharpbench.mjs compare $p $p 1 bal >"$d/bal-fan20111-$p-$p.log" 2>&1 || { fail=1;tail -6 "$d/bal-fan20111-$p-$p.log"|cut -c1-160; };done
python3 audit/reconcile855.py "$d";exit $fail
