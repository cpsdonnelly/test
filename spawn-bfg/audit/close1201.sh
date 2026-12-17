set -u
f=0
d=$(mktemp -d);echo "$d"
for t in organ951 duel391 brood173 brood239 broodReload174 orders589 organs1178 fleet256 fit253 tomb1160;do node audit/$t.mjs ${FLEETS1201:-} >$d/$t 2>&1 && echo PASS $t || { echo FAIL $t;tail -c320 $d/$t;f=1; };done
head -c200 $d/duel391
bash audit/combined1199.sh || f=1
exit $f
