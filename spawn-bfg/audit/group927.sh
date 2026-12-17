set -u
fail=0
for t in dock210 dock297 docks399 dock556 crew184 crew265 fit253 bio467;do timeout 90 node audit/$t.mjs >/tmp/group927-$t 2>&1 && echo PASS $t || { fail=1;tail -8 /tmp/group927-$t|cut -c1-160; };done
bash audit/faction918.sh || fail=1
bash audit/awards915.sh || fail=1
exit $fail
