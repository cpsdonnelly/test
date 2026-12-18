set -eu
base=${1:?archived fleets directory};d=$(mktemp -d);echo $d;f=0
for t in fleet256 fit413 command287 command365 commands1066 guard1228 organs1178 ark473 relic480 worlds507 mortalis340 faction1055 front1217 tomb1160 belis1069 relief1083 campaign296 appeals289 appeal131 restart459 pirates1095 tiers1197 contact1152 contacts1212 slot1147 relay1149 prize1159 cadia1071 guidus1046 clash1073 search1075 hive971 last1120 escort1093 silent984 convoys1203 deadline1150 editor1056 editor1222 markers1065 maps1253 duel208;do node audit/$t.mjs "$base" >$d/$t 2>&1 && echo PASS $t || { echo FAIL $t;tail -c450 $d/$t;f=1; };done
bash audit/priority1218.sh >$d/multiplayer || f=1;exit $f
