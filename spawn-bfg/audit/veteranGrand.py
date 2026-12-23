from ultramar import chapter,P,tr,M
from blackChoir import store
from pathlib import Path
import re
pairs={'venerableAft':'vengeance','venerableLine':'exorcist','venerableLong':'avenger'}
def build(k):
 P.clear();sc=tr.load('/workspace/single'+pairs[k]+'396Fish280.glb',force='scene',process=False)
 for m in sc.geometry.values():
  mat=m.visual.material
  if mat.name=='midnight':mat.baseColorFactor=[36,75,143,255]
  if mat.name=='crimson':mat.baseColorFactor=[32,59,119,255]
 chapter(1.61,-.25,-5.04,.66)
 for c,v in P.items():
  if not v:continue
  m=tr.util.concatenate(v);m.visual=tr.visual.TextureVisuals(material=M[c]);sc.add_geometry(m,geom_name=c)
 sc.apply_translation(-sc.bounds.mean(0));sc.apply_scale(1.16132/sc.extents[2]);path='/workspace/grand'+k+'.glb';sc.export(path);return k,sc.extents.round(7).tolist(),path
entries=list(map(build,pairs));g=Path('game.js');src=g.read_text()
for k,size,path in entries:
 src,n=re.subn(k+r':\s*\[[.0-9, ]+\]',k+':'+str(size),src);assert n==1
for e in entries:Path(e[0]+'.js').write_text("export const schema='bool',local=true,model='"+store(e)+"'\n")
g.write_text(src)
