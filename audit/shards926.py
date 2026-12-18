# Only alter fixture dispatch on a copy. No policy changes or tuning.
import json,sys,subprocess as sp,os,concurrent.futures,statistics
from pathlib import Path
root=Path('/tmp/frozen907-EA0j');logs=Path('/tmp/search907-RHDI');out=logs/'shards';out.mkdir(exist_ok=True)
s=(root/'sharpbench.mjs').read_text();p='slice(+(process.env.SKIP||0))';assert s.count(p)==1
(root/'one926.mjs').write_text(s.replace(p,'slice(+process.env.SKIP,+process.env.SKIP+1)'))
def rows(f):return [json.loads(x[5:]) for x in f.read_text().splitlines() if x.startswith('GAME ')]
def key(x):return (x['key'],x['side'],x['scen'])
keys={key(x) for x in rows(logs/'heur:heur.log')};assert len(keys)==40 and keys=={key(x) for x in rows(logs/'sharp:heur.log')}
orig=rows(logs/'search:sharp.log')
def run(i):
 f=out/str(i);k={x for x in keys if x[0].startswith(f'eval907/{i}/')};assert len(k)==2
 a=[x for x in orig if key(x) in k]
 if len(a)!=2 or set(map(key,a))!=k:
  env=dict(os.environ,SKIP=str(i),WORKERS='1',MATCHES='random:20',SCENS='all',GAMEDUMP='1',SEARCH='8,4,3,1');env.pop('SNAP',None);env.pop('VARIED',None)
  with f.open('w') as h:r=sp.run(['timeout','1200','node','one926.mjs','compare','search','sharp','1','eval907'],cwd=root,env=env,stdout=h,stderr=sp.STDOUT)
  if r.returncode:return None
  a=rows(f)
 if len(a)!=2 or set(map(key,a))!=k:return None
 def win(x):
  if x['result'].startswith('SEAT'):return int(int(x['result'][4])==x['side'])
  assert 'STALEMATE' in x['result'];return .5
 return sum(map(win,a))/2,sum((x['vp'][x['side']]-x['vp'][1-x['side']]) for x in a)/2
with concurrent.futures.ThreadPoolExecutor(3) as ex:res=list(ex.map(run,[*range(9,20),*range(9)]))
print(res);assert None not in res
score,vp=zip(*res);text=f'Frozen 907 recovered search vs Sharp only · 40 matched games, score {100*statistics.mean(score):.1f}% ±{196*statistics.stdev(score)/20**.5:.1f} pp. Mean margin {statistics.mean(vp):.1f} VP. Original complete pairs plus independent retries, fixture identity verified. No promotion.';print(text);Path('audit/search926.md').write_text(text+'\n')
