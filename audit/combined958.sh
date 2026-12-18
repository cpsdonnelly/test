set -u
fail=0
bash audit/awards915.sh || fail=1
for n in orbit941 campaign296 career565 replay323 replay406 placement543 rejoin123 join404 crew952 evac957 sails954 factions203;do node audit/$n.mjs >/tmp/$n.958 2>&1 && echo PASS $n || { fail=1;tail -c 550 /tmp/$n.958; };done
EPOCH=33 SAMPLE=10000 node audit/pilots558.mjs /tmp/sweep815.*/snaps/*.gz || fail=1
exit $fail
