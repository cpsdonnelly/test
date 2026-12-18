from pathlib import Path
from collections import Counter
import json
out=['# Balance reconciliation, 17 Dec','Each frozen batch stands separately. Replacement matches are current-build evidence only, not backfilled wins.']
def complete(p):
 try:
  games=[json.loads(l[5:]) for l in p.read_text().splitlines() if l.startswith('GAME ')]
  pairs={(r['key'],r['side']):r['result'] for r in games}
  return len(games)==len(pairs)==24 and all(pairs.get((k,1-i))==v for (k,i),v in pairs.items())
 except Exception:return False
for batch in ['amLaa3','x48KqD']:
 root=Path('/tmp/fleet-batch-'+batch); out.append('## '+batch)
 for p in sorted(root.glob('bal-*.log')):
  if complete(p):continue
  retries=[q.parent.name for q in Path('/tmp').glob('*/'+p.name) if q.parent.name.startswith(('fan830','cross849','rematch879','rematch888','rematch891','exit854','hard894','rematch900','recover901')) and complete(q)]
  out.append('- '+p.stem+': '+(', '.join(retries) or 'open'))
 if (root/'report.json').exists():
  for f in json.loads((root/'report.json').read_text())['failures']:
   if not f['name'].startswith('fan-'):continue
   for q in Path('/tmp').glob('recover901-*/'+f['name']+'.log'):
    rows=[json.loads(l[5:]) for l in q.read_text().splitlines() if l.startswith('GAME ')]
    assert len(rows)==2 and {r['side'] for r in rows}=={0,1} and rows[0]['key']==rows[1]['key'] and rows[0]['scen']==rows[1]['scen']=='fan10241'
    out.append('- '+f['name']+': '+q.parent.name)
 out.append('Final report: '+str((root/'report.json').exists()))
Path('audit/outstanding899.md').write_text('\n'.join(out)+'\n'); print('\n'.join(out))
