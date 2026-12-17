from pathlib import Path
import json,re,statistics as st
root=Path('/tmp/fleet-batch-x48KqD');rows=['# 808 same-side review · one record per fixture, no pooled mirrors','Scenario | Normal / Sharp: losing side wiped out, no enemy kills, median rounds (of 12)','---|---']
for n,a in re.findall(r'^- (\w+) · (\d+)/.*same side',Path('audit/frozen901-x48KqD.md').read_text(),re.M):
 seat=int(int(a)>6);s=[]
 for pilot in ('heur','sharp'):
  games=[json.loads(l[5:]) for l in (root/f'bal-{n}-{pilot}-{pilot}.log').read_text().splitlines() if l.startswith('GAME ')];assert len(games)==24
  g=[x for x in games if x['side']==0];assert len(g)==12
  s.append(f"{sum(x['dead'][seat]==x['ships'][seat] for x in g)}, {sum(x['dead'][1-seat]==0 for x in g)}, {st.median(x['turns'] for x in g)}")
 rows.append(f"{n} (seat {seat}) | "+' / '.join(s))
rows+=['','Elimination proxy only: fixed pieces can count among dead but not mobile ship totals. Zero kills is not a failed objective in an escape mission. No price or victory changes.'];Path('audit/concentration929.md').write_text('\n'.join(rows)+'\n');print(*rows,sep='\n')
