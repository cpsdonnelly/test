from finish20 import *
names={p[:2]:p.splitlines()[0].split('|')[1].split('[')[0].strip() for p in Path('audit/Tuned400-search-reach.txt').read_text().split('CASE ')[1:]}
a,x,w=read(root,True);b,y,z=read(more,False);c=validate(a+b,False);bad=collections.Counter(n for n,k,r in x+y)
R=lambda rows:[t for t in rows if t[0]['gate']]
allr=R(a+b); o=[];add=o.append
add('# Tuned vs Normal • movement search • 400k checkpoint\n')
add(f'**{len(a+b):,}/1,240 matched pairs verified** including 20 controls. {1240-len(a+b)} outstanding. Each pair plays the same matchup twice. All results from Tuned’s perspective. Wins exclude draws.\n')
add('## Without → with search\n')
def line(title,r):
 if not r:return
 def count(i):return [sum(q[i]['score']==s for q in r) for s in (1,.5,0)]
 u,v=count(1),count(2);n=len(r);d=v[0]-u[0];assert sum(u)==sum(v)==n
 add(f'**{title}** · {d:+} wins ({100*d/n:+.1f} percentage points)  ')
 for name,(win,draw,loss) in zip(['Without','With'],[u,v]):add(f'{name}: {win}/{n} wins ({win/n:.1%}), {draw} draws, {loss} losses  ')
 up,down=[sum((q[2]['score']-q[1]['score'])*j>0 for q in r) for j in (1,-1)]
 add(f'Better {up} · same {n-up-down} · worse {down}\n');return d
role=lambda r,j:[q for q in r if q[1]['played'][0]['role']==j]
for t,r in [('All tested sides, excluding control',allr),('Attacking',role(allr,'a')),('Defending',role(allr,'d')),('Fresh matchups',R(b)),('Earlier matchups',R(a))]:line(t,r)
add('Earlier matchups were chosen for weak performance. Fresh results are the cleaner comparison on these sides, not an estimate across all missions. Both samples exclude failed pairs.\n')
add('## What changed in the same matchup?\n\nWithout → with | Win | Draw | Loss\n---|---:|---:|---:')
for i,t in zip((1,.5,0),['Win','Draw','Loss']):add(t+' | '+' | '.join(str(sum(q[1]['score']==i and q[2]['score']==j for q in allr)) for j in (1,.5,0)))
print('\n'.join(o));rank=[]
for j,t in [('a','Attacking'),('d','Defending')]:
 rr=role(allr,j);add('\n## '+t+' • ranked by extra wins\n');ls=[]
 for n in sorted(set(q[0]['n'] for q in rr)):
  r=[q for q in rr if q[0]['n']==n];d=sum((q[2]['score']==1)-(q[1]['score']==1) for q in r);ls.append((d,n,r))
 for d,n,r in sorted(ls,key=lambda v:-v[0]):
  title=names[n].split(' — ')[-1];assert line(title,r)==d;rank.append((d,title));add(f'{sum(q[0]["n"]==n for q in b)} fresh pairs · {bad[n]} excluded attempts · {20-len(r)} still needed\n')
 print(t,len(ls),[sum((d>0)-(d<0)==i for d,n,r in ls) for i in (1,0,-1)])
assert len(rank)==61
print(sorted(rank)[:4],sorted(rank)[-4:]);add('## Control • search off in both runs\n');line('Destroy the Docks · attacking',[q for q in a+b if not q[0]['gate']]);add(f'## Limits\n\n{len(x)+len(y)} failed pairs excluded ({len(x)} earlier, {len(y)} fresh). Rath’s Last Stand alone accounts for {bad["58"]} exclusions. Search timeouts can favour matchups that finish quickly. Do not treat Rath as representative. “Better” includes losses becoming draws; the ranking counts only changes in win totals. Unchanged means same result, not necessarily same margin.\n');Path('audit/fullSearch23.md').write_text('\n'.join(o))
