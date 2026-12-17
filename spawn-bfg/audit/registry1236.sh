set -u
out=$(mktemp -d);echo $out;f=0
for x in ark473 relic480 worlds507 mortalis340 hulls946 commands1066 guard1228 organs1178 register1215 resolve1211 tomb1160 front1217 slot1147 contacts1212 relief1083 guidus1046 cadia1071 tiers1197 hive971 search1075 deadline1150 convoys1203;do node audit/$x.mjs >$out/$x 2>&1 && echo PASS $x || { echo FAIL $x;tail -c 310 $out/$x;f=1; };done
exit $f
