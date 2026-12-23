# Fit after retro and bore. y up, positive z forward. Keep every station aft of the bow.
from pathlib import Path
import subprocess,re,hashlib,concurrent.futures
import numpy as np,trimesh as t
keys=[k+'396'+f for k in ('avenger','exorcist','vengeance') for f in ('','Fish280')]
def old(k):return Path('/workspace/'+('bores' if 'Fish' in k else 'retro')+k+'.glb')
def target(k):return Path('/workspace/beak'+k+'.glb')
def fit(k):
 sc=t.load(old(k),process=False); mats={m.visual.material.name:m.visual.material for m in sc.geometry.values()};pieces={};fish='Fish' in k
 def add(c,m):pieces.setdefault(c,[]).append(m)
 def solid(c,pts):add(c,t.convex.convex_hull(np.asarray(pts)))
 def bar(c,p,q,r):add(c,t.creation.cylinder(r,segment=[p,q],sections=12))
 def collar(c,z,w,b,h,d,bv):
  pts=np.array([[s*w,y,l] for y in [b,h] for s in [-1,1] for l in [z-d/2,z+d/2]])
  solid(c,np.vstack([pts-np.sign(pts-[0,(h+b)/2,z])*q for q in np.eye(3)*bv]))
 red,gold,navy,silver,black='crimson brass midnight porcelain iron'.split()
 for m in sc.geometry.values():
  c=m.visual.material.name
  if c in [red,'bore']:continue
  if c in [gold,silver]:
   m.update_faces(m.triangles[:,:,2].max(1)<(3.46 if c==gold else 3.0));m.remove_unreferenced_vertices()
  if len(m.faces):add(c,m)
 # A stepped neck supports the high gun decks; a low, raked upper cheek and rising shoe meet in a horizontal ram.
 collar(navy,3.21,1.128,-1.124,1.12,.473,.068)
 collar(gold,3.106,1.157,-1.143,1.147,.081,.017)
 collar(silver,3.352,1.165,-.817,.939,.227,.046)
 collar(gold,3.463,1.17,-.762,.891,.068,.016)
 def width(z):return 1.106-.422*(z-3.49)
 def top(z):return .784-.604*(z-3.49)
 def sole(z):return -.51+.095*(z-3.49)
 def sections(a):return [[s*w,y,z] for z,w,y in a for s in (-1,1)]
 stations=[3.452,4.966,5.143]
 cheeks=[]
 for z in stations:
  w=width(z);hi=max(-.123,top(z));lo=sole(z)
  cheeks += [(z,w-.04,lo-.012),(z,w,lo+.032),(z,w,hi-.049),(z,w-.076,hi),(z,.056,hi+.091)]
 plate=t.convex.convex_hull(np.array(sections(cheeks)))
 if fish:
  # Through the descending face, not a raised turret or a painted circle.
  holes=[t.creation.cylinder(.106,2.25,sections=32).apply_translation([x,y,4.797]) for x in [-.484,.484] for y in [-.084,.191,.466]]
  new=plate.difference(holes,engine='manifold');assert new.is_volume
  p=new.triangles_center;mask=(p[:,2]>3.66)&((abs(new.face_normals[:,2])<.01)|(p[:,2]<3.674))&(abs(p[:,0])<.6)&(abs(p[:,0])>.37)&(p[:,1]>-.20)
  for c,keep in [(red,~mask),('bore',mask)]:
   part=t.Trimesh(new.vertices,new.faces[keep],process=False);part.remove_unreferenced_vertices();add(c,part)
 else:add(red,plate)
 # Gold lower rubbing strake over a slimmer, dark swept keel.
 for c,a,b,q in [(gold,-.084,.016,.043),(navy,-.192,-.078,-.036)]:
  solid(c,sections([(z,width(z)+q+f,sole(z)+v) for z in [3.454,5.157] for f,v in [(-.034,a),(0,a+.03),(0,b-.02),(-.015,b)]]))
 # Sloped centre rib and swept edge caps. Flat double chevron set into each cheek.
 for x in (-1,1):
  bar(gold,[x*(width(3.49)-.049),top(3.49)-.016,3.49],[x*(width(4.97)-.049),top(4.97)-.016,4.97],.036)
  for i,(A,B) in enumerate([((3.61,-.354),(3.61,.546)),((3.61,.546),(4.84,-.204)),((3.61,-.354),(4.84,-.204)),((3.914,.327),(4.168,-.125)),((4.168,-.125),(3.63,-.125)),((4.192,.173),(4.42,-.265))]):
   a,y=A;b,u=B;dz=b-a;dy=u-y;l=np.hypot(dz,dy)
   for c,r,h in [(navy,.057,.024),(gold,.026,.039)]:
    solid(c,[[x*(width(z)+d),j,z] for z0,y0 in (A,B) for g in [-r,r] for z,j in [(z0+dy*g/l,y0-dz*g/l)] for d in [h-.026,h]])
 # Armoured beak: solid, stepped facets and a capped point, no open muzzle on the ablative fit.
 for c,a,b,w1,w2,h1,h2 in [(gold,4.976,5.206,.416,.31,.198,.162),(navy,5.197,5.438,.306,.197,.157,.122),(gold,5.366,5.438,.245,.221,.155,.147),(silver,5.431,5.7411232,.199,.043,.119,.049)]:
  solid(c,[[s*w*f,-.246+h*v,z] for z,w,h in [(a,w1,h1),(b,w2,h2)] for s in [-1,1] for f,v in [(.69,-1),(1,-.63),(1,.63),(.69,1)]])
 out=t.Scene()
 for c,ms in pieces.items():
  u=t.util.concatenate(ms);u.visual=t.visual.TextureVisuals(material=mats[c]);out.add_geometry(u,geom_name=c)
 out.export(target(k));return re.search('cdn/value.*?glb',subprocess.check_output(['spawn','upload',str(target(k))],text=True))[0]
if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(3) as pool:urls=list(pool.map(fit,keys))
 for k,url in zip(keys,urls):
  p=Path(k+'.js');p.write_text(re.sub('cdn/value.*?glb',url,p.read_text()));print(k,url)
