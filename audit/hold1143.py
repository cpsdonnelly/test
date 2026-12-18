import json,sys,statistics
from pathlib import Path
p=Path(sys.argv[1]);d=[]
for k in [0,3]:
 games=[json.loads(l[5:]) for l in (p/f'{k}-sharp.log').read_text().splitlines() if l.startswith('GAME ')]
 r={q['key']:q['progress'][0]['exit'] for q in games if q['side']==0};assert len(r)==20;d.append(r)
 print(['Spread','Split'][len(d)-1],sum(r.values()),'exits,',sum(n>=6 for n in r.values()),'wins /20')
a,b=d;assert a.keys()==b.keys();x=[b[k]-a[k] for k in a];print('split better / tied / worse',sum(i>0 for i in x),x.count(0),sum(i<0 for i in x),'paired mean gain',statistics.mean(x))
