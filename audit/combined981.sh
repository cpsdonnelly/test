set -u
f=0;d=$(mktemp -d /tmp/air981-XXXX);echo $d
for n in air981 attack980 d976 evac957 hive971 cross967 exit975 restore977 orbit941 contact815 career565 private394 rejoin245 recovery814 equipment950 hulls946 crew952;do timeout 25 node audit/$n.mjs >$d/$n 2>&1 && echo PASS $n || { echo FAIL $n;tail -c 520 $d/$n;f=1; };done;exit $f
