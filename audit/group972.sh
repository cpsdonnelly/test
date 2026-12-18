set -u
d=$(mktemp -d /tmp/group972-XXXX);echo $d;f=0
for i in edit972 hive971 orbit941 preview939 commit934 career565 position916 recovery814 rejoin123 private394 contact815 duel391 trophy568 practice591 traits948 equipment950 organ951 crew952 allied343 swarm463 reserves285 wing275 brood173 knight367 fleet246 fleet256;do timeout 45 node audit/$i.mjs >$d/$i 2>&1 && echo PASS $i || { echo FAIL $i;tail -c 420 $d/$i;f=1; };done
bash audit/close960.sh >$d/split 2>&1 || { tail -30 $d/split;f=1; };head -14 $d/split;exit $f
