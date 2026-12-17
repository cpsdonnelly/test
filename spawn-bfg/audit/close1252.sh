set -eu
out=$(mktemp -d);echo "$out";f=0
for x in front1217 relief1083 contacts1212 editor1056 editor1222 markers1065 guard1228 commands1066 tomb1160 xr1241 last1120 silent984 prize1159 convoys1203 guidus1046;do node audit/$x.mjs >$out/$x 2>&1 && tail -1 $out/$x || { tail -c450 $out/$x;f=1; };done
bash audit/priority1218.sh >$out/party || f=1;exit $f
