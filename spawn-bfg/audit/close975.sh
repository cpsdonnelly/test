set -u
d=$(mktemp -d /tmp/closed975-XXXX);echo $d;f=0
for t in exit975 recon973 hive971 edit972 practice819 contact815 recovery814 private394 rejoin123 rejoin245 award915 trophy568 practice591 faction203 factions203 bio467 chaos461 navy396 ork325 ork328 tau205 crew952 equipment950 traits948 orbit941 position916;do if test -f audit/$t.mjs;then timeout 35 node audit/$t.mjs >$d/$t 2>&1 && echo PASS $t || { echo FAIL $t; tail -c 540 $d/$t;f=1; };fi;done
exit $f
