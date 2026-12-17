from pathlib import Path
import json
for d in Path('/tmp').glob('search907-*'):
 out=['# Frozen 907 · separate paired evaluation, 20 fixtures per comparison','No training or snapshot writes. Search 8,4,3,1 vs Sharp is not a comparison to Normal.'];keys=None
 for tag in ['heur:heur','sharp:heur','search:sharp']:
  f=d/(tag+'.log');lines=f.read_text().splitlines() if f.exists() else [];rows=[json.loads(l[5:]) for l in lines if l.startswith('GAME ')];k={(r['key'],r['side'],r['scen']) for r in rows}
  if len(k)!=40 or len(rows)!=40 or not all((i,1-s,c) in k for i,s,c in k) or '40 games' not in lines[-1]:out.append(tag+' pending or incomplete');continue
  if keys is None:keys=k
  if k!=keys:out.append('Fixture mismatch; do not combine.')
  out.append(lines[-1])
 Path('audit/results907.md').write_text('\n\n'.join(out)+'\n');print(out)
