from pathlib import Path
import re
p=Path('audit');lines=(p/'sources831.md').read_text().split('\n\n');f=(p/'factions.md').read_text().splitlines();g={};h=''
for l in f:
 if l.startswith('## '):h=l[3:]
 if l.startswith('**L'):g[h+' '+l.split('**')[1]]=l
out=['# Family references, not proof of profile or equipment correctness'];miss=[]
for l in lines[1:]:
 if 'manual review' in l:
  k=l.split()[0];q=re.search('"([^"]+)"',l);title=q[1] if q else 'Dominus Astra' if k=='astra354' else None
  if title:refs=[h for h,v in g.items() if title.lower() in v.lower()][:3]
  else:refs=['XR ship '+v for keys,v in [('iron5 dying5 moon5','142 Mortalis'),('claw5 flayed5 rose5','143 Torture'),('scale349 lotus5 mirror5','144 Succubus'),('blade5 thorn5','145 Corsair'),('spike5 fang5','146 Subjugation')] if k in keys.split()]
  if refs:l=l.replace('manual review','; '.join(refs))
  else:miss.append(k)
 out.append(l)
(p/'sources838.md').write_text('\n\n'.join(out));print('unmatched',len(miss),miss)
