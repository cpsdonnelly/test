"""Join old and fresh Hard movement comparisons, never impute missing results."""
from pathlib import Path
import json,collections,sys,runpy,os
root=Path('../battle-search400'); more=Path('../battle-search20'); combined=Path('../battle-search20-all')
def rows(path):
 if not path.exists(): return []
 return [json.loads(s) for s in path.read_text().splitlines() if s.strip()]
def read(path,archived):
 p=json.loads((path/'schedule.json').read_text()); seen={}
 for row in rows(path/'observed.jsonl'):
  k=(row['id'],row['arm']); assert k not in seen;seen[k]=row['result']
 assert len(seen)<=2*len(p)
 ok=[];failed=[];pending=[]
 for t in p:
  i=t['id'];a,b=(seen.get((i,m)) for m in ('off','on'))
  ref=t['ref']['played'][0]
  if a is None or b is None:pending.append(t);continue
  reason=''
  if any(x.get('error') or x.get('runaway') or x.get('score') not in (0,0.5,1) or not x.get('details') for x in [a,b]):reason='error or cap'
  elif not a.get('played') or len(a['played'])!=1 or a['played']!=b.get('played') or any(a['played'][0][k]!=ref[k] for k in ['side','role','scenario','key','match','rules']):reason='identity mismatch'
  elif archived and (a['played']!=t['ref']['played'] or any(a[k]!=t['ref'][k] for k in ('score','margin'))):reason='baseline not reproduced'
  elif a['details']['picks'] or (not t['gate'] and b['details']['picks']):reason='wrong gate'
  elif not b['details']['picks'] and any(a[k]!=b[k] for k in ('score','margin')):reason='different without search'
  if reason:failed.append((t['n'],t['f']['key'],reason));continue
  ok.append((t,a,b))
 return ok,failed,pending

def merge():
 old,errors,wait=read(root,True);new,bad,left=read(more,False)
 print('valid, excluded, pending. archived:',len(old),len(errors),len(wait),'fresh:',len(new),len(bad),len(left))
 if wait or left:return False
 cases=old+new
 assert len(cases)==len(set(t['f']['key'] for t,_,_ in cases))
 assert collections.Counter(t['n'] for t,_,_ in cases)=={f'{i:02}':20 for i in range(1,63)}
 combined.mkdir(exist_ok=True);plan=[];obs=[];stats=collections.defaultdict(list)
 for i,(t,a,b) in enumerate(cases):
  plan.append(dict(t,id=i,ref={k:a[k] for k in ('played','score','margin')}))
  obs.extend(dict(id=i,arm=arm,result=res) for arm,res in zip(['off','on'],[a,b]))
  if i>=len(old):stats[t['n']].append((a['score'],b['score']))
 (combined/'schedule.json').write_text(json.dumps(plan));(combined/'observed.jsonl').write_text(''.join(json.dumps(x)+'\n' for x in obs))
 dest=Path('audit/Tuned400-search20-results.txt')
 code=Path('audit/searchRead400.py').read_text().replace('../battle-search400','../battle-search20-all').replace('1270','2480').replace('635','1240').replace('1240 archived fixtures including 12 Docks negative controls.',f'1,240 matched pairs: {len(old)} archived and {len(new)} fresh. Includes 20 Docks controls.').replace('Tuned400-search-results.txt',dest.name).replace('{len(errors)} excluded.',f'{len(errors)+len(bad)} attempts excluded before replacement.')
 exec(compile(code,'pairedAnalysis','exec'),{})
 def line(n,arr):
  count=lambda j: '/'.join(str(sum(x[j]==v for x in arr)) for v in (1,.5,0))
  return f'{n}   n={len(arr)}    {count(0)} → {count(1)}'
 fresh=[x for n,v in stats.items() if n!='02' for x in v]
 appendix=['','Fresh seeds alone • off → on W/D/L. Cases with 20 archived pairs have no fresh observations.',line('All except Docks',fresh)]+[line(k,stats[k]) for k in sorted(stats)]
 appendix+=['','Excluded attempts before replacement (case, fixture, reason)']+['   '.join(x) for x in errors+bad]
 dest.write_text(dest.read_text()+'\n'+'\n'.join(appendix)+'\n');return True
if __name__=='__main__':merge()
