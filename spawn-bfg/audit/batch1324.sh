set -u
d=$(mktemp -d);echo "$d";f=0
for test in batch1324 private394 duels990 backup242 rejoin245 resume277 title1305 recovery814 campaign296 appeals289 restart459 replay323 replay406 trophy568 practice819 credit420 profiles860 commands1066 faction1055 starters1284 factions1279 editor1056 editor1222 position916 duel1312 split1310 enemy1306 queue1301;do node audit/$test.mjs >$d/$test 2>&1 && echo PASS $test || { echo FAIL $test;tail -c590 $d/$test;f=1; };done
EPOCH=33 SAMPLE=10000 node audit/pilots558.mjs /tmp/sweep815.1fKPAu/snaps/*.gz >$d/pilots && tail -c260 $d/pilots || f=1
CAUSAL_EPOCH=33 node audit/causal580.mjs /tmp/sweep815.1fKPAu/snaps >$d/causal && tail -c210 $d/causal || f=1
exit $f
