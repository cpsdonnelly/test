set -u
fail=0
bash audit/faction918.sh >/tmp/res921 || fail=1;grep FAIL /tmp/res921
for m in heur sharp;do timeout 50 env SCENS=fan60211 MATCHES=random:2 WORKERS=2 GAMEDUMP=1 node sharpbench.mjs compare $m $m 1 fan >/tmp/rebel921$m 2>&1 || fail=1;tail -9 /tmp/rebel921$m|cut -c1-155;done
exit $fail
