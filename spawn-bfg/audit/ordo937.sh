set -u
out=$(mktemp -d /tmp/ordo937-XXXX);echo "$out";fail=0
for t in guard400 tele400 lord401 ret402 lords403 guard415 boarding422 radical429 cutters421 marks428 guest411 attach412 credit420;do timeout 100 node audit/$t.mjs >"$out/$t" 2>&1 && echo PASS $t || { fail=1;echo FAIL $t;tail -8 "$out/$t"|cut -c1-130; };done
bash audit/finish933.sh || fail=1
exit $fail
