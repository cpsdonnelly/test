set -eu
bash audit/rosters824.sh
r=$(mktemp -d /tmp/exit854-XXXX);echo $r
for m in heur sharp; do WORKERS=2 MATCHES=random:12 SCENS=fan30103 GAMEDUMP=1 BATCH_PAIR_MS=90000 node sharpbench.mjs compare $m $m 1 bal > "$r/bal-fan30103-$m-$m.log" 2>&1;done
python audit/flags817.py "$r"
python - "$r" <<'PY'
import collections,json,glob,sys
for f in glob.glob(sys.argv[1]+'/*.log'):
 R=[json.loads(l[5:]) for l in open(f) if l.startswith('GAME ')];assert len(R)==24;print(f,collections.Counter(r['result'] for r in R if not r['side']));print(collections.Counter((s[0],s[1],s[2],s[3]) for r in R if not r['side'] for s in r['exits850']))
PY
