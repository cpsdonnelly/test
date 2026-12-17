set -u
d=$(mktemp -d /tmp/flight956-XXXX);echo $d
for t in sails954 orbit941 practice819 star877 field160 field339 field454 command365 orders257 orders465 orders589 broodReload174 reload128 credit420 profiles860 fleet246 fleet256 navy396 chaos461 tau205 crew952 organ951 attach412 equipment950 recovery814 duel391 position916 career565;do node audit/$t.mjs >$d/$t 2>&1 && echo PASS $t || { echo FAIL $t;tail -c400 $d/$t; };done
SCENS=fan90125 MATCHES=random:6 VARIED=1 GOALS940=1 GAMEDUMP=1 WORKERS=3 BATCH_PAIR_MS=45000 timeout 135 node sharpbench.mjs compare sharp sharp 1 bal >$d/tears 2>&1
grep '^GAME ' $d/tears |grep '"side":0' |cut -c1-370;tail -c 200 $d/tears
