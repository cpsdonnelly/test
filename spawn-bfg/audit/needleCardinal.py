# Cardinal, 20 December. Positive z fore. Keep everything behind the prow shoulder.
import trimesh as t, numpy as np, subprocess,re
from pathlib import Path
sc=t.load('/workspace/speedcardinal.glb',process=False);mats={m.visual.material.name:m.visual.material for m in sc.geometry.values()};ps={}
def add(c,m):ps.setdefault(c,[]).append(m)
nav,steel,gold,red,ivory='midnight iron brass crimson porcelain'.split()
for m in sc.geometry.values():
 c=m.visual.material.name; a=m.triangles;mask=(a[:,:,2].min(1)<3.435)
 if c==ivory:mask&=a[:,:,2].max(1)<3.0
 if c==gold:mask&=a[:,:,2].max(1)<3.45
 if not mask.any():continue
 u=t.Trimesh(m.vertices.copy(),m.faces[mask],process=False);u.remove_unreferenced_vertices();add(c,u)
def hull(c,pts):add(c,t.convex.convex_hull(np.array(pts)))
def spar(c,p,q,r):add(c,t.creation.cylinder(r,segment=[p,q],sections=10))
def tube(c,y,z,r,h):add(c,t.creation.cylinder(r,h,sections=32).apply_transform(t.geometry.align_vectors([0,0,1],[0,1,0])).apply_translation([0,y,z]))
def box(c,y,z,w,h,d):
 pts=np.array([[a,b,l] for a in [-1,1] for b in [-1,1] for l in [-1,1]]);hull(c,np.vstack([pts*([w/2,h/2,d/2]-q)+[0,y,z] for q in np.eye(3)*min(.03,min(w,h,d)*.25)]))
# Lower jaw sweeps up to meet the leading ridge. Edges bevel into the shadowed keel.
for a,b in zip([(2.91,.808,-.694),(3.58,.856,-.761),(4.246,.654,-1.04),(4.705,.556,-1.221),(5.115,.416,-.187)],[(3.58,.856,-.761),(4.246,.654,-1.04),(4.705,.556,-1.221),(5.115,.416,-.187),(5.227,.34,.038)]):
 hull(nav,[[s*w*f,y,z] for z,w,k in (a,b) for f,y in [(1,.115),(.97,k*.45),(.68,k+.036),(.5,k)] for s in [-1,1]])
for s in [-1,1]:
 for i in range(4):
  z=3.37+i*.37;w=.881-max(0,z-3.58)*.279
  spar(steel,[s*w,.103,z],[s*(w-.092),-.666-.126*i,z-.208],.076)
  spar(gold,[s*(w+.018),-.042,z],[s*(w-.06),-.377,z-.105],.025)
# Low blade, brass-edged upper truss. Keep its ridge under the forward guns.
rows=[(2.923,.891,.699),(3.402,1.038,.687),(4.412,.898,.581),(4.79,.726,.492),(5.31,.426,.292),(5.852513,.028,.121)]
for a,b in zip(rows,rows[1:]):
 for c,lo,hi,ratio in [(nav,-.007,.109,.97),(gold,.103,.15,1.03),(red,.142,None,1),(gold,None,None,1.014)]:
  hull(c,[[s*w*ratio*fac,y,z] for z,w,k in [a,b] for fac,y in [(1,lo if lo!=None else max(.157,k-.046)),(.946,hi if hi!=None else max(.182,k)+(.025 if lo==None else 0))] for s in [-1,1]])
 for sign in [-1,1]:
  z0,w0,y0=a;z1,w1,y1=b
  for f in ([0,.5] if z1-z0>.85 else [0]):
   if z0>5:continue
   pts=[]
   for r in [f,f+(.25 if z1-z0>.85 else .5),f+(.5 if z1-z0>.85 else 1)]:
    pts.append([sign*((1-r)*w0+r*w1),max(.163,(1-r)*y0+r*y1-.029) if len(pts)!=1 else .146,(1-r)*z0+r*z1])
   for p,q in zip(pts,pts[1:]):spar(gold,p,q,.029)
# FP6, two triple mounts staggered above the blade, beneath the dorsal lance line.
for z,y in [(2.96,1.402),(4.202,.999)]:
 tube(nav,(y-.139+.536)*.5,z,.356,y-.139-.536);tube(gold,y-.143,z,.366,.047)
 box(nav,y,z,.69,.262,.498);box(steel,y+.136,z-.028,.568,.051,.379)
 for x in [-.189,0,.189]:
  for a,b,r,c in [(.18,.325,.087,steel),(.292,.341,.091,gold),(.337,.658,.058,steel),(.626,.714,.071,gold),(.71,.722,.051,nav)]:spar(c,[x,y,z+a],[x,y,z+b],r)
# Central cutwater below the splayed armour, replacing the lowest turret.
hull(steel,[[s*w,y,z] for s in [-1,1] for z,y,w in [(3.347,-.55,.24),(4.571,-1.56,.107),(4.655,-1.56,.119),(5.064,-.11,.245)]])
out=t.Scene()
for c,ms in ps.items():
 u=t.util.concatenate(ms);u.visual=t.visual.TextureVisuals(material=mats[c]);out.add_geometry(u,geom_name=c)
assert np.allclose(out.extents,sc.extents),(out.bounds,sc.bounds)
path='/workspace/needleCardinal.glb';out.export(path);url=re.search('cdn/value.*?glb',subprocess.check_output(['spawn','upload',path],text=True))[0];Path('cardinal.js').write_text("export const schema='bool',local=true,model='"+url+"'\n")
