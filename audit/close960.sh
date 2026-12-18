set -eu
root=$PWD;d=$(mktemp -d /tmp/labels960-XXXX);echo $d
mkdir $d/audit
base=/tmp/sweep815.1fKPAu
cp -r $base/learned $d;cp $base/scenfam.js $d;cp $base/audit/{split565,modes582,split574}.mjs $d/audit
cd $d
sed -i 's/,28)/,33)/g' audit/modes582.mjs
sed -i 's/let id=r.ruleset.*draw(r.key):0/let id=r.key.startsWith("independent846")?2:0/' audit/modes582.mjs
sed -i 's/s.max,id?5:10/s.max,r.scen==="pelu"?null:id?5:10/' audit/modes582.mjs
sed -i 's/rules:27/rules:33/' audit/split574.mjs
fail=0
node audit/split574.mjs $base/snaps >pairs 2>&1 && tail -2 pairs || { tail -c 410 pairs;fail=1; }
for n in $base/datascenario $base/init846.*/data $base/full846.*/data;do src=$base/snaps;if [[ $n != *datascenario ]];then src=$(dirname $n)/snaps;fi;echo $n;node audit/split565.mjs $src $n >split 2>&1 && tail -11 split || { tail -c 510 split;fail=1; };done
cd $root
for t in alien240 alien346 bio467 brood173 captain511 flag316 flag455 flag576 holds517 knight367 roles251 roles377 storm270 wyrm440 blasts207 ghost366 pair307 private394 repair287 repair469 rejoin123 rejoin245 practice819 orbit941 position916;do node audit/$t.mjs >$d/$t 2>&1 && echo PASS $t || { echo FAIL $t;tail -c 320 $d/$t;fail=1; };done
exit $fail
