from ultramar import chapter,P,tr,M
from blackChoir import store
from pathlib import Path
import numpy as np
names=['Repulsive','Executor','Nephilim','Retaliator']
def make(name):
 P.clear();k='venerable'+name;sc=tr.load('/workspace/choir'+name.lower()+'.glb',force='scene',process=False)
 sc.apply_translation(-sc.bounds.mean(0));sc.apply_scale(600/sc.extents[2]);
 for m in sc.geometry.values():
  mat=m.visual.material
  if mat.name in ('claret','blood','shadow','wash'):mat.baseColorFactor={'claret':[36,75,143,255],'blood':[51,103,176,255],'shadow':[17,34,67,255],'wash':[28,57,107,255]}[mat.name]
  if mat.name=='warp':mat.emissiveFactor=[1,.24,.025]
  if mat.name=='eye':mat.emissiveFactor=[.25,.66,1]
 verts=np.concatenate([m.vertices for m in sc.dump()]);p=verts[(abs(verts[:,2]+160)<20)&(abs(verts[:,1])<22)];x=np.max(p[:,0]);chapter(x,0,-160,19)
 for c,v in P.items():
  if not v:continue
  m=tr.util.concatenate(v);m.visual=tr.visual.TextureVisuals(material=M[c]);sc.add_geometry(m,geom_name=c)
 sc.apply_translation(-sc.bounds.mean(0));sc.apply_scale(1.16132/sc.extents[2]);path='/workspace/'+k+'.glb';sc.export(path);return k,sc.extents.round(7).tolist(),path
if __name__=='__main__':
 entries=list(map(make,names));urls=list(map(store,entries));p=Path('game.js');s=p.read_text();g=Path('shipGallery.js');t=g.read_text();assert 'venerableRepulsive' not in s
 for (k,size,path),url,n in zip(entries,urls,names):
  s=s.replace('const SIZES = {','const SIZES = {'+k+':'+str(size)+',',1).replace('"venerableAft",','"'+k+'","venerableAft",',1)
  t=t.replace('const studies7031={',"const studies7031={"+k+":'Venerable Strike Cruiser [Chaos · "+n+"]',",1)
  assert t.count(k)==1 and s.count(k)==2
  Path(k+'.js').write_text("export const schema='bool',local=true,model='"+url+"'\n")
 p.write_text(s);g.write_text(t)
