set -eu
root=$(mktemp -d /tmp/form1140.XXXXXX);echo "$root";cp *.js *.mjs *.json "$root";cp -r learned "$root";cd "$root";cp game.js base.txt
for n in 0 3; do sed "s/G.line1138=isAI(ATK())||globalThis.bfgBench?0:/G.line1138=isAI(ATK())||globalThis.bfgBench?$n:/" base.txt >game.js
for agent in sharp;do SCENS=fan30202 MATCHES=random:20 WORKERS=3 GAMEDUMP=1 GOALS940=1 timeout 150 node sharpbench.mjs compare $agent $agent 1 hold1143 >$n-$agent.log 2>&1 || { tail -c400 $n-$agent.log;exit 1; };done;done
python3 - <<'PY'
import glob,json
for f in sorted(glob.glob('*.log')):
 rows=[json.loads(l[5:]) for l in open(f) if l.startswith('GAME ')];assert len(rows)==40
 print(f,[(r["key"],r['progress'][0]['exit']) for r in rows if r['side']==0])
PY
