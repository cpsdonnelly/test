from ultramar import P,M,chapter,tr,at,tube,block,pi
import blackChoir as bc, ruinPlates as rp, numpy as np,re
from pathlib import Path
names=dict(zip(['v'+i+'480' for i in 'abcdef'],'emperor apocalypse oberon desecrator retribution relictor'.split()))
colors={'midnight':[36,75,143],'crimson':[32,59,119],'claret':[36,75,143],'blood':[51,103,176],'shadow':[17,34,67],'wash':[28,57,107]}
def make(k):
 name=names[k];chaos=k in ['vd480','vf480'];P.clear()
 if chaos:
  bc.P.clear();bank=rp.bank
  if k=='vd480':rp.bank=lambda z,x,y,w,t,n:bank(z,x,y,w,'M',4)
  try:rp.swept(name)
  finally:rp.bank=bank
  sc=tr.Scene()
  for c,v in bc.P.items():
   if v:
    m=tr.util.concatenate(v);m.visual=tr.visual.TextureVisuals(material=__import__("copy").deepcopy(bc.M[c]));sc.add_geometry(m,geom_name=c)
  chapter(52,-30,-149,20);scale=[1.13/sc.extents[2]]*3
 else:
  sc=tr.load('/workspace/single'+name+'.glb',force='scene',process=False);scale=[.087,.085,sc.extents[2]/(sc.bounds[1,2]/.0883068473488021+13.86455)] if k in ['va480','vc480'] else [.087,.085,abs(sc.bounds[0,2])/13.86455];sc.apply_scale(1/np.array(scale))
  chapter(1.536,1.85,-11.93,.57)
  for s in [-1,1]:
   if k in ('va480','vb480','ve480'):
    for i in range(2 if k=='va480' else 6):
     for y in [.465,-.54]:
      with at(s*1.54,y,2.13-i*1.56,s*pi/2):
       block('cobalt',0,0,0,1.22,.68,.4,.06)
       for a in [-.285,.285]:
        for c,r,z,d in [('dark',.239,.29,.28),('gold',.234,.441,.062),('night',.169,.476,.019)]:tube(c,a,0,z,r,d,n=16)
   if k=='vc480':
    block('cobalt',s*.6,-.5,5.83,1.28,.8,.54,.07);block('night',s*.6,-.5,6.12,1.04,.56,.08);block('gold',s*.6,-.824,6.18,1.16,.074,.44);block('blueLight',s*.6,-.27,6.17,.94,.055,.04)
 for m in sc.geometry.values():
  mat=m.visual.material
  if mat.name in colors:mat.baseColorFactor=colors[mat.name]+[255]
  if mat.name=='warp':mat.emissiveFactor=[1,.24,.025]
  if mat.name=='eye':mat.emissiveFactor=[.25,.66,1]
 for c,v in P.items():
  if v:
   m=tr.util.concatenate(v);m.visual=tr.visual.TextureVisuals(material=M[c]);sc.add_geometry(m,geom_name='chapter'+c)
 sc.apply_scale(scale);sc.apply_translation(-sc.bounds.mean(0));path='/workspace/relic'+k+'.glb';sc.export(path);return k,sc.extents.round(7).tolist(),path
if __name__=='__main__':
 entries=list(map(make,names));bc.install(entries)
