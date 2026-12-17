set -u
out=$(mktemp -d /tmp/confirm933-XXXX);echo "$out";fail=0
for t in commit934 factions203 practice819 escape920 career565 ranks439 navy383 navy396 chaos461 tau205 service256 service257 recovery814 extra810;do timeout 100 node audit/$t.mjs >"$out/$t" 2>&1 && echo PASS $t || { fail=1;echo FAIL $t;tail -12 "$out/$t"|cut -c1-140; };done
exit $fail
