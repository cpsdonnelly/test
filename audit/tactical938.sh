set -u
fail=0
bash audit/finish933.sh || fail=1
for sc in fan90004 fan60211; do timeout 120 env SCENS=$sc GAMEDUMP=1 MATCHES=random:2 VARIED=1 WORKERS=2 node sharpbench.mjs compare sharp sharp 1 review938 > /tmp/$sc-938.log 2>&1 || fail=1;grep -c ^GAME /tmp/$sc-938.log;tail -2 /tmp/$sc-938.log|cut -c1-140;done
exit $fail
