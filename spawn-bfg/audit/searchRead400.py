from pathlib import Path
import math,json,collections,re
W=Path('../battle-search400'); D=Path('audit');plan=json.load(open(W/'schedule.json'));rs={};heads={l[5:7]:l[11:] for l in (D/'Tuned400-investigation.txt').read_text().splitlines() if l.startswith('CASE ')}
for l in open(W/'observed.jsonl'):
 r=json.loads(l);k=(r['id'],r['arm']);assert k not in rs;rs[k]=r['result']
assert len(rs)==2*len(plan)==1270
by=collections.defaultdict(list);ex=collections.Counter();errors=[]
for t in plan:
 i=t['id'];a,b=[rs[i,arm] for arm in ['off','on']];why='';n=t['n']
 if any(x.get('error') or x.get('runaway') for x in (a,b)):why='error/cap'
 elif any(x.get('played')!=t['ref']['played'] for x in (a,b)):why='identity mismatch'
 elif any(a[k]!=t['ref'][k] for k in ('score','margin')):why='baseline not reproduced'
 elif a['details']['picks'] or (not t['gate'] and b['details']['picks']):why='wrong gate'
 elif not b['details']['picks'] and any(a[k]!=b[k] for k in ('score','margin')):why='different without search'
 if why:ex[n]+=1;errors.append(f'{n}   {i}   {why}   {t["f"]["key"]}');continue
 by[n].append((a,b))
def pval(g,l):
 k=g+l;return min(1,2*sum(math.comb(k,t) for t in range(min(g,l)+1))/2**k)
def ci(w,n):
 z=1.96;p=w/n;u=p+z*z/(2*n);v=z*math.sqrt((p*(1-p)+z*z/(4*n))/n);return '–'.join(f'{100*x/(1+z*z/n):.0f}' for x in [u-v,u+v])+'%'
def counts(x,i):return [sum(r[i]['score']==s for r in x) for s in (1,.5,0)]
def score(x):return '/'.join(map(str,x))
sections=collections.defaultdict(list);pv=[];overall=[];others=[]
for k,title in heads.items():
 x=by[k];n=len(x);a,b=counts(x,0),counts(x,1);pick=sum(r['details']['picks']>0 for q,r in x);change=sum(r['details']['changed']>0 for q,r in x);g=sum(q['score']!=1 and r['score']==1 for q,r in x);l=sum(q['score']==1 and r['score']!=1 for q,r in x);p=pval(g,l)
 if not n:sections[6].append(f'{k}   {title}: no comparable pairs');continue
 cat=5 if k=='02' else 4 if not pick else 3 if not change else 0 if 2*b[0]>n else 1 if b[0]>a[0] else 2
 if k!='02':pv.append((p,k));overall+=x
 else:others+=x
 sections[cat].append(f'{k}   {title}\n   Off {score(a)} → on {score(b)}   |   {100*a[0]/n:.1f}% → {100*b[0]/n:.1f}%   |   on interval {ci(b[0],n)}\n   +{g} wins gained / −{l} lost   |   paired p={p:.4f}   |   searched {pick}/{n}, switched {change}/{n}, excluded {ex[k]}')
pv.sort();sig=[]
for i,(p,k) in enumerate(pv):
 if p>.05/(61-i):break
 sig.append(k)
assert len(overall)+len(others)+len(errors)==635
A=counts(overall,0);B=counts(overall,1);print(len(overall),A,B,len(errors),[len(sections[k]) for k in range(7)])
report=['BATTLEFLEET / HARD MOVEMENT SEARCH ADDED TO 400k TUNED','Same weak seat vs Normal. 635 archived fixtures including 12 Docks negative controls.','',f'{len(overall)} comparable pairs outside Docks. W/D/L off {score(A)}, on {score(B)}. {len(others)} Docks controls. {len(errors)} excluded.',f'{len(sections[0])} sides with a searched move changed and a strict majority. {len(sections[1])} more improved without clearing half.',f'Holm 5% paired screens among the 61 eligible sides: {", ".join(sig) or "none"}. Exploratory only: the sample was chosen by the off results.','','Frozen epoch 210, same fixture and seat replayed both ways; real opponent Normal. Hard search settings: 8 candidates maximum, 4 initial simulations, top 3, one standard error, objective weight 1. Uses Sharp on both sides inside forecasts. Docks excluded as in game. Counts include eligible games with no actual search. W/D/L, outright wins. Search and switch counts are battles with at least one such event, not moves. Gained/lost count changes between wins and non-wins. Two-sided exact paired test on discordant wins. Intervals are descriptive 95% Wilson win-rate intervals, not simultaneous bounds. The same initial seed does not ensure aligned dice after actions differ. The test checks outcomes, not which hypothesis is true. Revalidate on new seeds. No conclusion about the printed mission if it differs from the simulation.','','A barely positive result or a null is not proof of a capability gap. Check opportunity, switch, objective availability and matchup first. A majority is a lead for replication, not a confirmed fix.']
for i,h in enumerate(['Over 50%, search switched','Improved but not over 50%','Flat or worse with switches','Search ran but never switched','No eligible choice searched','Docks • search disabled in game','No comparable results']):report+=['',h+'   /   '+str(len(sections[i])),*sections[i]]
report+=['','Quarantine',*(errors or ['None'])];out='\n'.join(report);assert max(map(len,out.splitlines()))<2000;(D/'Tuned400-search-results.txt').write_text(out)
