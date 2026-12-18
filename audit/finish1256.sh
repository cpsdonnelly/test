set -eu
d=$(mktemp -d);echo "$d";f=0
for t in maps1253 remaining968 editor1043 editor1056 editor1222 practice819 guard1228 commands1066 faction1055 front1217 tomb1160 relay1149 prize1159 relief1083 search1075 clash1073 cadia1071 guidus1046 pirates1095 last1120 silent984 hive971 convoys1203 recovery814 duels990 private394 tables1193 delivery167 damage1086;do node audit/$t.mjs >$d/$t 2>&1 && echo PASS $t || { echo FAIL $t;tail -c380 $d/$t;f=1; };done
bash audit/retention1179.sh >$d/labels || f=1
exit $f
