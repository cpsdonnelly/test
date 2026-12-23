import marsFins as f, numpy as np,trimesh as tr,re,subprocess,concurrent.futures as pool
from pathlib import Path
# one solid web. Only face relief and the studs are reflected.
def loft(c,r):
 n=len(f.parts.get(c,[]));original(c,r)
 if np.min(np.array(r)[:,:,0])<0:del f.parts[c][n+(len(f.parts[c])-n)//2:]
original=f.loft;f.loft=loft;f.xyz=lambda z,d,u:[u,-d,z];f.fins()
G='avenger396 exorcist396 vengeance396'.split();G+=[k+'Fish280' for k in G];B='emperor oberon retribution apocalypse astra354 victis353 victoryHull247 victoryFish250'.split()
keys=f.keys+G+B
sources={k:('beak'+k if k in G else 'line12'+('emperor' if k=='astra354' else k) if k in B else 'ventral'+k) for k in keys}
raw=f.old;f.old=lambda k:raw(k) if k in f.keys else Path('../'+sources[k]+'.glb');f.out=lambda k:Path('../single'+k+'.glb');template={k:np.array(v) for k,v in f.parts.items()}
def make(k):
 for c,v in template.items():f.parts[c]=v*[1.19,1.26,1.25]+[0,0,-1.31] if k in B else v*[1.16,1.23,1.07] if k in G else v
 f.make(k)
for k in keys:make(k)
def upload(k):
 p=Path(k+'.js');s=p.read_text();h=f.sha(Path('../'+sources[k]+'.glb'));assert h in s,k
 a=tr.load(f.old(k),process=False);b=tr.load(f.out(k),process=False);assert np.allclose(a.extents[[0,2]],b.extents[[0,2]]) and b.extents[1]>a.extents[1],k
 v=np.concatenate([m.vertices for m in b.dump()]);tip=v[v[:,1]<v[:,1].min()+b.extents[1]*.075,0];assert abs(tip.min()+tip.max())<.0001 and np.ptp(tip)<.17*b.extents[0],k
 link=subprocess.check_output(['spawn','upload',str(f.out(k))],text=True);assert f.sha(f.out(k)) in link
 return p,s.replace(h,f.sha(f.out(k))),b.extents[1]/a.extents[1]
with pool.ThreadPoolExecutor(4) as ex:batch=list(ex.map(upload,keys))
p=Path('game.js');g=p.read_text();a=g.index('const SIZES = {');s=g[a:]
for k,(_,_,r) in zip(keys,batch):
 if k in f.keys:continue
 for name in ([k,'victory'] if k=='victoryHull247' else [k]):
  s,n=re.subn(r'(\b'+name+r':\s*\[[.0-9]+,\s*)([.0-9]+),',lambda m:m[1]+str(round(float(m[2])*r,7))+',',s);print(name,n)
for path,src,r in batch:path.write_text(src)
p.write_text(g[:a]+s)
