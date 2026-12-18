set -u
d=$(mktemp -d /tmp/antioc-XXXX);echo $d;f=0
for t in recon973 hive971 edit972 reserves285 boarding795 private394 recovery814 rejoin123 fleet246 fleet256 roles377 crew952 traits948 practice819 orbit941 position916;do node audit/$t.mjs >$d/$t 2>&1 && echo PASS $t || { tail -c 650 $d/$t;f=1; };done
for n in 70501 70506;do SCENS=fan$n MATCHES=random:1 WORKERS=2 GAMEDUMP=1 timeout 45 node sharpbench.mjs compare sharp heur 1 bal >$d/$n 2>&1 || f=1;tail -c 750 $d/$n;done;exit $f
