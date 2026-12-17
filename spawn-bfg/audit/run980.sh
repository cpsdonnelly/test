set -u
f=0
for i in attack980 d976 evac957 hive971 exit975 edit972 restore977 private394 rejoin245 recovery814 position916 contact815 crew952 equipment950;do node audit/$i.mjs >/tmp/check980-$i 2>&1 && echo PASS $i || { tail -c 600 /tmp/check980-$i;f=1; };done
SCENS=fan30016 MATCHES=random:3 WORKERS=2 GAMEDUMP=1 timeout 60 node sharpbench.mjs compare sharp heur 1 bal >/tmp/evac980 2>&1 || f=1;tail -c 1150 /tmp/evac980;exit $f
