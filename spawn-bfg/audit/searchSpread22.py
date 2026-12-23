from search20Read import read,more,root,Path
from collections import defaultdict,Counter
import random,statistics,re
names={p[:2]:p.splitlines()[0].split('|')[1].split('[')[0].strip() for p in Path('audit/Tuned400-search-reach.txt').read_text().split('CASE ')[1:]}
old,x,_=read(root,True);data,y,_=read(more,False)
rows=[(t,a,b) for t,a,b in data if t['gate']];assert len({t['f']['key'] for t,a,b in rows})==len(rows)
by=defaultdict(list);missions=defaultdict(list)
for t,a,b in rows:
 r=(int(a['score']==1),int(b['score']==1),b['score']-a['score'],b['details']['changed']>0)
 by[t['n']].append(r);missions[t['f']['only']].append(r)
def net(v):return sum(b-a for a,b,_,_ in v)
def split(d):
 z=[net(v) for v in d.values()];return f'{len(z)} total: {sum(i>0 for i in z)} up, {z.count(0)} flat, {sum(i<0 for i in z)} down'
rank=sorted(missions,key=lambda k:-net(missions[k]));top=sum(net(missions[k]) for k in rank[:3]);total=sum(map(net,missions.values()));N=len(rows)
rng=random.Random(22);pairs=[(net(v),len(v)) for v in missions.values()];boot=[]
for _ in range(10000):
 a,b=zip(*rng.choices(pairs,k=len(pairs)));boot.append(100*sum(a)/sum(b))
boot.sort();a,b,c,d=zip(*(r for v in by.values() for r in v));assert sum(b)-sum(a)==total
report=['# Is the lift spread across missions?',f'Interim · 22 Dec. Tuned at 400,000 games vs Normal, not the 540,000 checkpoint. {len(old)+len(data)}/1,240 matched pairs verified overall. Analysis below uses only {N} fresh pairs with search allowed. No archived matches or Destroy the Docks controls. Each pair uses the same starting conditions.', '',f'Wins: {sum(a)} → {sum(b)} ({100*total/N:+.1f} percentage points). Counting draws as half: {100*sum(c)/N:+.1f} points. At least one move changed in {sum(d)} pairs.',f'Missions: {split(missions)}. Scenario sides: {split(by)}. Flat means equal win totals, not necessarily the same wins.',f'The three largest mission gains account for {top:+} net wins. The rest combined: {total-top:+}. This is a sensitivity check, not a new test set.',f'Approximate 95% spread resampling whole missions together 10,000 times: {boot[250]:+.1f} to {boot[9749]:+.1f} percentage points. Small and incomplete samples, selected weak sides only; not a prediction for every mission or proof of any cause.','', '| Mission and side | Pairs | Wins off → on | Net |','|---|---:|---:|---:|']
for k in rank:
 for n in sorted({t['n'] for t,_,_ in rows if t['f']['only']==k}):
  v=by[n];report.append(f'| {names[n]} | {len(v)} | {sum(r[0] for r in v)} → {sum(r[1] for r in v)} | {net(v):+} |')
Path('audit/searchSpread22.md').write_text('\n\n'.join(report[:7])+'\n'+'\n'.join(report[7:])+'\n');print(*report[:14],sep='\n')
with open('PROGRESS.md','a') as f:f.write('\n22 Dec · Movement search spread: '+report[3]+' '+report[4]+' '+report[5]+' See audit/searchSpread22.md.\n')
