set -eu
unset SNAP VARIED
export WORKERS=4 SWAP1338=1 GAMEDUMP=1 MATCHES=gothic,incursion
p=$(mktemp -d);echo "$p"
for scen in fleet engage;do SCENS=$scen node sharpbench.mjs compare heur heur 30 balance1338 >$p/$scen 2>&1 || { tail -c800 $p/$scen;exit 1; };done
python3 - "$p" <<'PY'
import sys,json,pathlib,collections
report=['Epoch 197 · Normal both sides · 1000 points each. Counts per scenario across 30 paired starts. No tuning.'];rows=[]
for scen in ['fleet','engage']:
 pairs=collections.defaultdict(dict);count=collections.Counter()
 for line in open(sys.argv[1]+'/'+scen):
  if not line.startswith('GAME '):continue
  g=json.loads(line[5:]);assert g['scen']==scen;side=g['side'];pairs[g['key']][side]=g;rows.append(g);assert g['balance1338'][side][0]=='gothic' and g['balance1338'][1-side][0]=='incursion';r=g['result'];assert r.startswith(('SEAT0 WINS','SEAT1 WINS','STALEMATE'));count[r[:5]]+=1
  if r.startswith('SEAT'):count[g['balance1338'][int(r[4])][0]]+=1
 assert len(pairs)==30
 for a in pairs.values():assert a[0]['balance1338']==a[1]['balance1338'][::-1]
 report.append(scen+' '+str(dict(count)))
assert len(rows)==120;print(*report,sep='\n');pathlib.Path('audit/results1338.md').write_text('\n\n'.join(report)+'\n\n'+json.dumps(rows))
PY
