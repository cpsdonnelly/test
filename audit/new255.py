"""Run with python3 audit/new255.py. Cross-index local evidence; no simulation or source edits."""
from pathlib import Path
import json,re,collections
root=Path(__file__).resolve().parent
def read(f):return (root/f).read_text()
def data(f):return json.loads(read(f+'.json'))
queue=data('missionQueue984');maps=data('blueprintMaps991')['sheets'];pairs=data('mapPairs993')
def split(f):return {int(n):s.strip() for n,s in re.findall(r'^### (\d+) · (.*?)(?=^### |\Z)',read(f+'.md'),re.M|re.S)}
rows=split('text249Rows');charts=split('chart249-register');gaps={}
for label,group in zip('PBFCU',read('triage145.md').split('\n## ')[1:]):
 for i in re.findall(r'^### (\d+) ',group,re.M):gaps[int(i)]=label
follow={int(i):set(a) for i,a in re.findall(r'\[#(\d+)\]\([^)]+\) ([FIEVS]+) ',read('follow253.md'))}
scale=set(map(int,re.findall(r'^- (\d+) · ',read('maps253.md'),re.M)))
archive=[l.split(' | ') for l in read('text249Archive.md').splitlines() if '.pdf](' in l and ' | ' in l];pages=sum(int(l[1]) for l in archive);thin=sum(int(l[2]) for l in archive)
issues=[];totals=collections.Counter();out=[];cited=set()
for n,x in enumerate(queue,1):
 k=x['id'];s=maps[k];p=pairs[str(n)];a=rows[n];b=charts[n];pdf=x['sourcePdf'];cited.add(pdf)
 def check(t,msg):
  if not t:issues.append(str(n)+' '+msg)
 check(n==s['sheet'] and k==p['id'],'sheet/pair ID');check(not any([x['approved'],p['approved'],s['approved']]),'approval')
 check(x['url'] in a and x['url'] in b,'extract link');check(pdf in a and pdf in b,'PDF link');check(any(pdf in z[0] and ('#s%d)'%n) in z[3] for z in archive),'archive link')
 fields=re.findall(r'([FIEVS]):(found|blocked|linked|N/A)',a);totals.update(v for f,v in fields);check(set(f for f,v in fields if v in ('blocked','linked'))==follow.get(n,set()),'follow field set')
 chart=b.splitlines()[0].split(') · ')[-1] if ') · ' in b.splitlines()[0] else 'see register'
 title=x['title'].replace('|','/')
 out.append(f"[{n}](text249Rows.md#s{n}) | [{title}]({pdf}) | {chart} | {gaps.get(n,'—')} | {'27' if n in scale else '—'} | {' '.join(f+':'+v for f,v in fields) or '—'} | {''.join(sorted(follow.get(n,[]))) or '—'}")
summary=f'{len(queue)} queue · {len(rows)} text · {len(maps)} sheet · {len(pairs)} pair · {len(set(charts)&set(rows))} chart identities · {len(archive)} volumes ({len(cited)} cited) · {pages} pages ({thin} native-thin) · {len(gaps)} triage flags · {len(scale)} scale flags ({len(set(gaps)&scale)} overlap) · {dict(totals)} · {len(follow)} follow-up rows / {sum(map(len,follow.values()))} fields.'
print(summary,issues)
(root/'new255-index.md').write_text('# Blueprint crosswalk · 255\n\n[Read the amendments first](new255.md). '+summary+'\n\nChecks: queue number + ID against sheet/pair, approvals, pinned PDF and extract links in chart and text, ID under its archive PDF, follow-up letters versus blocked or linked fields. Exceptions (check manually): '+(', '.join(issues) or 'none')+'. Identity checks, not geometry tests. Ancillary charts outside 1–211 excluded.\n\n[Prior 96](triage145.md): P parent, B broken or missing source, F figure, C conflict, U local setup. 27 = [scale note](maps253.md). [Atlas pages](chart249-register.md) are not PDF source pages. [249](text249.md) is historical; last column = [253](follow253.md) checks, not counts of still missing rules. F forces, I opener, E stop, V victory, S setup. — no such flag, not a pass.\n\nID | Primary volume | Atlas | Prior | Scale | 249 | 253\n---|---|---|---|---|---|---\n'+'\n'.join(out)+'\n')
