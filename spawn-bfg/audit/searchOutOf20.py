from search20Read import read,root,more,Path
names={p[:2]:p.splitlines()[0].split('|')[1].split('[')[0].strip() for p in Path('audit/Tuned400-search-reach.txt').read_text().split('CASE ')[1:]}
a=read(root,True)[0];b=read(more,False)[0];rows=a+b
assert len(names)==62 and len({t['f']['key'] for t,_,_ in rows})==len(rows)
import sys
final="--final" in sys.argv
if final:
 from finish20 import validate
 validate(rows,True)
out=['# Tuned vs Normal · movement search','400,000 checkpoint · interim. Target: 20 matched pairs per side. Fractions use only completed, verified games. Pending pairs count as neither losses nor wins. Only verified pairs appear. Earlier games selected for weak results; fresh games are independent. Destroy the Docks is a control with search disabled in both groups.',f'{len(rows)} of 1,240 pairs verified.']
if final:out[1]='400,000 checkpoint · final. Each side: 20 matched games per column. Earlier pairs were selected for weak performance. Destroy the Docks is a separate control, search disabled in both columns.'
for role in ['ATTACKER','DEFENDER']:
 out+=['','## Tuned '+role.lower(),'','| Mission | Without | With | Pending each |','|---|---:|---:|---:|']
 for n,name in sorted(names.items()):
  if not name.startswith('TUNED '+role):continue
  r=[v for v in rows if v[0]['n']==n];assert len(r)<=20
  x,y=[sum(v[i]['score']==1 for v in r) for i in (1,2)];fmt=lambda wins:f'{wins}/{len(r)}' if r else '—';line=f'| {name.split(" — ")[-1]} | {fmt(x)} | {fmt(y)} | {20-len(r)} |';out.append(line if n!="02" else line.replace("| ","| CONTROL · ",1))
  if 'Pirate Hulks' in name:print(line)
assert len([l for l in out if l.startswith('| ') and not l.startswith('| Mission')])==62
if not final:
 out[0] += ' · incomplete'
 out[2]+='\n\nIncomplete sides (wins / finished pairs only):\n'+ '\n'.join('- '+l.strip('| ').replace(' | ', ' · ')+' still needed' for l in out if l.startswith('| ') and l.split('|')[-2].strip().isdigit() and int(l.split('|')[-2])>0)
Path('audit/searchOutOf20.md').write_text('\n\n'.join(out[:3])+'\n'+'\n'.join(out[3:])+'\n')
