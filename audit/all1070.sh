set -u
fail=0
bash audit/group1067.sh || fail=1
bash audit/faction978.sh || fail=1
exit $fail
