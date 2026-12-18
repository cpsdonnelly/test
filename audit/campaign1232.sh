set -u
d=$(mktemp -d);echo $d;f=0
for t in campaign296 appeals289 appeal131 restart459 belis1069 relief1083 pirates1095 hunt1067 tiers1197 recovery814 contact1152 contacts1212 slot1147 relay1149 return1148 prize1159 last1120 silent984 sol1044 escort1093 front1217 editor1056 markers1065 guard1228;do node audit/$t.mjs >$d/$t 2>&1 && echo PASS $t || { echo FAIL $t;tail -c500 $d/$t;f=1; };done
exit $f
