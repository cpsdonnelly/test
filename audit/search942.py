from pathlib import Path
import json
for root in Path('/tmp').glob('search907-*'):
 def read(f):return [json.loads(l[5:]) for l in f.read_text().splitlines() if l.startswith('GAME ')]
 def ident(r):return r['key'],r['scen'],r['side']
 expect={ident(r) for r in read(root/'sharp:heur.log')};assert len(expect)==40
 got={};conflict=set()
 for f in [root/'search:sharp.log',*(root/'shards').glob('*')]:
  for r in read(f):
   k=ident(r);assert k in expect
   if k in got and got[k]!=r:conflict.add(k)
   got[k]=r
 missing=expect-set(got);matched=[k for k in expect if k in got and (*k[:2],1-k[2]) in got];msg=f'# 942 · Search vs Sharp recovery\n{len(matched)//2}/20 matched fixtures; {len(missing)} missing games, {len(conflict)} conflicts. No pooling with 815.\n'
 if not missing and not conflict:msg+=f"Score {sum(.5 if 'WINS' not in r['result'] else int(r['result'].startswith('SEAT'+str(r['side']))) for r in got.values())/40:.1%}\n"
 else:msg+='No complete comparison. Missing fixture indices: '+', '.join(sorted({k[0].split('/')[1] for k in missing}))+'\n'
 Path('audit/search942.md').write_text(msg);print(msg)
