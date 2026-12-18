set -u
d=$(mktemp -d /tmp/roster824-XXXXXX) || exit 1;echo "$d";fail=0
for n in fit158 fit253 fit413 muster253 factions203 refit281;do if node audit/$n.mjs >$d/$n 2>&1;then echo PASS $n;else echo FAIL $n;tail -10 $d/$n|cut -c1-145;fail=1;fi;done
bash audit/combined820.sh >$d/combined 2>&1 || fail=1;grep -E 'Error|FAIL|pass|boarding 23|GAME ' $d/combined|cut -c1-155
exit $fail
