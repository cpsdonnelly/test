from search20Read import read,more,root,Path
import re,math,collections
text=Path('audit/Tuned400-search-reach.txt').read_text()
labels={};cases={}
for part in text.split('CASE ')[1:]:
 n=part[:2];codes=re.findall(r'H\d \[([DCN])\]',part);assert len(codes)==3
 labels[n]=next(c for c in 'DCN' if c in codes);cases[n]=part.splitlines()[0].split('|')[1].split('[')[0].strip()
assert len(labels)==62
old,ex,_=read(root,True);data,bad,_=read(more,False)
rows=[(t,a,b) for t,a,b in data if t['gate']];print(len(old)+len(data),len(ex)+len(bad),len(rows))
report=['# Does movement search help where predicted?',f'Tuned at 400k versus Normal. Interim: {len(rows)} fresh pairs, excluding Destroy the Docks. Selected weak sides only; still filling gaps. Gains and losses count changes to and from outright wins.','', '| Prediction | Pairs | Changed at least one move | Wins before → after | Gained / lost |','|---|---:|---:|---:|---:|']
def summary(name,rs):
 g=sum(a['score']!=1 and b['score']==1 for t,a,b in rs);l=sum(a['score']==1 and b['score']!=1 for t,a,b in rs);switch=sum(b['details']['changed']>0 for t,a,b in rs);w=sum(a['score']==1 for t,a,b in rs)
 report.append(f'| {name} | {len(rs)} | {switch} | {w} → {w+g-l} | +{g} / −{l} |')
for k,name in zip('DCN',['Direct','Conditional only','Neither']):summary(name,[r for r in rows if labels[r[0]['n']]==k])
summary('All',rows);print(*report[-4:],sep='\n')
report+=['','Direct means at least one suspected problem could be tackled by a movement choice. Conditional requires other circumstances. Neither means a different move might compensate without addressing the suspected problem. The predictions concern reach, not guaranteed wins. Repeated sides, uneven samples and unfinished pairs preclude a causal verdict.','', '| Side | Pairs | Changed at least one move | Wins before → after | Gained / lost |','|---|---:|---:|---:|---:|']
for n in sorted(labels):
 rs=[r for r in rows if r[0]['n']==n]
 if rs:summary(cases[n],rs)
Path('audit/hyp22.md').write_text('\n'.join(report)+'\n')
