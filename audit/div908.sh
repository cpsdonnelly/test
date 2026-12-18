set -u
out=$(mktemp -d /tmp/div908-XXXX);echo "$out";fail=0
for m in heur sharp;do timeout 25 env SCENS=fan90004 MATCHES=random:2 GAMEDUMP=1 WORKERS=2 node sharpbench.mjs compare $m $m 1 fan >"$out/$m" 2>&1||fail=1;tail -14 "$out/$m"|cut -c1-180;done
node audit/practice819.mjs |tail -2
exit $fail
