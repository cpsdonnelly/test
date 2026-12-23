import forgeSeal as seal, marsFins as f, numpy as np,trimesh as tr,re,subprocess,concurrent.futures as pool
from pathlib import Path
# Single web as on Navy ships. Use the corrected parent for cruiser conversions.
def loft(c,r):
 n=len(f.parts.get(c,[]));original(c,r)
 if np.min(np.array(r)[:,:,0])<0:del f.parts[c][n+(len(f.parts[c])-n)//2:]
original=f.loft;f.loft=loft;f.xyz=lambda z,d,u:[u,-d,z];f.fins()
raw=seal.importbody
def importbody(key):
 if key.startswith('ventral'):return raw('single'+key[7:])
 meshes=raw(key)
 if key.startswith(('six','line12')):
  big=key.startswith('line12')
  for c,v in f.parts.items():
   pts=np.array(v)*[.10353,.1071,.11]+[0,0,-.11528] if big else np.array(v)*[.038,.041,.04]+[0,-.001,.024]
   seal.put(c,tr.Trimesh(vertices=pts,faces=np.arange(len(pts)).reshape(-1,3),process=False))
 return meshes
seal.importbody=importbody
keys=seal.cruisers+seal.lights+list(seal.bigs)
def make(k):
 import argent
 old=Path("/workspace/seal"+k+".glb");ext=tr.load("/workspace/line12"+seal.bigs[k]+".glb" if k in seal.bigs else old,process=False).extents
 e=seal.fit(k)
 if k in argent.mechs:e=argent.make(k)
 v=np.vstack([m.vertices for m in tr.load(e[2],process=False).dump()]);tip=v[v[:,1]<v[:,1].min()+np.ptp(v[:,1])*.05,0]
 assert np.allclose(ext[[0,2]],np.ptp(v,axis=0)[[0,2]],atol=.00001) and np.max(abs(tip))<ext[0]*.095,(k,ext,e,tip.min(),tip.max())
 return e
if __name__=='__main__':
 with pool.ProcessPoolExecutor(4) as p:entries=list(p.map(make,keys))
 with pool.ThreadPoolExecutor(4) as p:urls=list(p.map(seal.store,entries))
 game=Path('game.js');g=game.read_text();a=g.index('const SIZES = {');s=g[a:]
 for (k,size,path),url in zip(entries,urls):
  s,n=re.subn(r'\b'+k+r':\s*\[[.0-9, ]+\]',k+':'+str(size),s);assert n==1,(k,n)
 for k,url in zip(keys,urls):Path(k+'.js').write_text("export const schema='bool',local=true,model='"+url+"'\n")
 game.write_text(g[:a]+s);print(len(entries))
