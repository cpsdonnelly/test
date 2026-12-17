set -u
out=$(mktemp -d /tmp/all898-XXXX);echo "$out"; fail=0
bash audit/close884.sh >"$out/reg" 2>&1 || fail=1;grep FAIL "$out/reg";grep -c PASS "$out/reg"
for f in command287 command365 fleet246 fleet256 chaos220 prices212;do if timeout 300 node audit/$f.mjs >"$out/$f" 2>&1;then echo PASS $f;else echo FAIL $f;tail -9 "$out/$f" |cut -c1-125;fail=1;fi;done
EPOCH=33 SAMPLE=10000 node audit/pilots558.mjs $(find /tmp/sweep815.*/snaps -name '*.gz') >"$out/pilot" 2>&1||fail=1; head -10 "$out/pilot"|cut -c1-120
exit $fail
