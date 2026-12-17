set -eu
d=$(mktemp -d);echo "$d";f=0
for t in editor1056 editor1043 editor1222 practice819 markers1065 maps1253 guard1228 replay323 replay406 campaign296 restart459 commands1066 front1217 tomb1160 faction1055 relief1083 relay1149 search1075 cadia1071 guidus1046 pirates1095 last1120 silent984 hive971 convoys1203 deadline1150; do node audit/$t.mjs >$d/$t 2>&1 && echo PASS $t || { echo FAIL $t;tail -c700 $d/$t;f=1; };done
bash audit/priority1218.sh >$d/duel 2>&1 && echo PASS duel-and-labels || { tail -c700 $d/duel;f=1; }
head -c 160 $d/editor1056;exit $f
