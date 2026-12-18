set -u
f=0;d=$(mktemp -d /tmp/evac976-XXXX);echo $d
for t in d976 evac957 orders257 orders465 orders589 crew184 crew265 wing255 wing275 broodReload174 reload128 credit420 duel132 duel208 duel391 rejoin245 recovery814 position916 practice819 profiles860 fleet246 fleet256 prices212 command365 edit972 yard970 exit975;do timeout 40 node audit/$t.mjs >$d/$t 2>&1 && echo PASS $t || { echo FAIL $t;tail -c 560 $d/$t;f=1; };done
bash audit/awards915.sh || f=1
for n in 30016 30511;do SCENS=fan$n MATCHES=random:1 WORKERS=2 GAMEDUMP=1 timeout 45 node sharpbench.mjs compare sharp heur 1 bal >$d/$n 2>&1 || f=1;tail -c 510 $d/$n;done;exit $f
