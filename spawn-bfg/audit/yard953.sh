set -eu
d=$(mktemp -d /tmp/yard953-XXXX);echo $d
for i in 0 1 2;do
 sed -e "s/seed=1;seed<=90/seed=$((1+i*10));seed<=$((10+i*10))/" -e "s|/tmp/chaos220|$d/$i-|" audit/chaos220.mjs | sed "s|../docks.js|./docks.js|" >$d/shard$i.mjs
 node --input-type=module - hard <$d/shard$i.mjs >$d/log$i 2>&1 &
done
for t in hulls946 preview939 orbit941 commit934 turn947 crew265 equipment950 recovery814;do node audit/$t.mjs >$d/$t 2>&1 && echo PASS $t || tail -c 500 $d/$t;done
EPOCH=33 SAMPLE=10000 node audit/pilots558.mjs /tmp/sweep815.*/snaps/*.gz |tail -c 350
wait
python3 - "$d" <<'PY'
import json,sys
for a in [json.load(open('/tmp/base953.json'))[:30],sum([json.load(open(sys.argv[1]+'/'+str(i)+'-hard')) for i in range(3)],[])]:print(len(a),[sum(x[k] for x in a) for k in ['stations','dock','inner','won']],sum(x['lost']>=x['need'] for x in a))
PY
