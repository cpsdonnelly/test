set -eu
base=/tmp/sweep815.1fKPAu/snaps
out=$(mktemp -d);echo "$out"
EPOCH=33 SAMPLE=10000 node audit/pilots558.mjs "$base"/*.gz >"$out/labels"
CAUSAL_EPOCH=33 node audit/causal580.mjs "$base" >"$out/causal"
python3 - "$base" <<'PY'
import glob,gzip,json,collections,sys,hashlib
c=collections.Counter();k=collections.defaultdict(list);files=[]
for f in sorted(glob.glob(sys.argv[1]+'/*.gz')):
 files.append(hashlib.sha256(open(f,'rb').read()).hexdigest())
 for line in gzip.open(f):
  r=json.loads(line);k[r['key']].append(tuple(r['minds']))
  for q in r['snaps']:c[r['minds'][1-q['after']]]+=1
print(len(k),c,collections.Counter(map(len,k.values())))
assert sum(c.values())==2953 and sum(map(len,k.values()))==200
open('audit/retention1179.md','w').write('# Frozen pilot labels · epoch 33\n\n200 games. Next seat totals: '+str(dict(c))+'\n\nInput SHA256, sorted by filename:\n\n'+'\n\n'.join(files)+'\n')
PY
head -c380 "$out/labels";tail -c220 "$out/causal"
