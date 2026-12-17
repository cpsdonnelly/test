set -u
f=0;d=$(mktemp -d /tmp/wing983-XXXX);echo $d
for n in silent984 wing983 wing255 wing275 air981 attack980 d976 evac957 hive971 cross967 exit975 restore977 orbit941 contact815 career565 private394 rejoin245 recovery814 equipment950 hulls946 crew952 preview939 flags455;do test -f audit/$n.mjs || continue;timeout 25 node audit/$n.mjs >$d/$n 2>&1 && echo PASS $n || { echo FAIL $n;tail -c 520 $d/$n;f=1; };done
SCENS=fan90026 MATCHES=random:1 WORKERS=2 GAMEDUMP=1 timeout 45 node sharpbench.mjs compare sharp heur 1 bal >$d/b 2>&1 || f=1;tail -c 540 $d/b;exit $f
