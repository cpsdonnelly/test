import json,sys,pathlib
out=['# 940 · fresh Sharp mirrors, side 0 only · diagnostics not win rates','Separate from 808. Tears is an additional case. Each seat shown as exits / convoy exits / boarded (capital) / other disengagements / still present.']
for f in sorted(pathlib.Path(sys.argv[1]).iterdir()):
 rows=[json.loads(l[5:]) for l in f.read_text().splitlines() if l.startswith('GAME ')]
 if len(rows)!=4 or len(set((r['key'],r['side']) for r in rows))!=4 or any(not any(o['key']==r['key'] and o['side']!=r['side'] and o['result']==r['result'] for o in rows) for r in rows):out.append(f.name+' incomplete or asymmetric');continue
 for r in rows:
  if r['side']:continue
  q=r['objectives'];p=' | '.join('{exit}/{cargo}/{boarded}({capitals})/{out}/{alive}'.format(**a) for a in r['progress']);extra=q['line'].replace('\n',' ') if q else 'packet '+str(r['packet']) if f.name=='fan70511' else ''
  out.append(f"- {f.name} {r['key']} {r['result']} T{r['turns']} {p} {extra}")
pathlib.Path('audit/goals940.md').write_text('\n'.join(out)+'\n');print(*out,sep='\n')
