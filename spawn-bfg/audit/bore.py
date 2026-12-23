# Post-process retro.py sculpts; retain materials, dimensions, and weapons outside pod.
import trimesh as t,numpy as np, pathlib,subprocess,re,concurrent.futures
from pathlib import Path
names='lunar gothic dictator tyrant mercuryFish257 arm396 overlord dominion avenger396Fish280 vengeance396Fish280 exorcist396Fish280'.split()
def work(k):
 sc=t.load('/workspace/retro'+k+'.glb'); grand='Fish280' in k;w=1.25 if grand else 1;h=1.2 if grand else 1
 holes=[]; removed=0
 for x in [-.54,.54]:
  for y in [-.566,-.246,.074]:
   c=t.creation.cylinder(.128,2,sections=28);c.apply_scale([w,h,1]);c.apply_translation((x*w,y*h,5.5));holes.append(c)
 for key,m in list(sc.geometry.items()):
  mat=m.visual.material;name=mat.name
  if name=='crimson':
   m.merge_vertices(merge_norm=True,merge_tex=True);new=m.difference(holes,engine='manifold');assert new.is_volume and new.volume<m.volume-.12
   # Deep gunmetal inner walls with a dark stop.
   p=new.triangles_center;inside=(abs(abs(p[:,0]/w)-.54)<.131)&(np.min(abs(p[:,1,None]/h-np.array([-.566,-.246,.074])),axis=1)<.131)&(p[:,2]>4.49)&((abs(new.face_normals[:,2])<.01)|(p[:,2]<4.51))
   assert inside.sum()>240
   for b,msk,col in [('lining',inside,t.visual.material.PBRMaterial(name='bore',baseColorFactor=[6,8,12,255],roughnessFactor=1.,metallicFactor=0.)),('shell',~inside,mat)]:
    u=t.Trimesh(vertices=new.vertices,faces=new.faces[msk],process=False);u.remove_unreferenced_vertices();u.visual=t.visual.TextureVisuals(material=col);sc.add_geometry(u,geom_name=b)
   sc.delete_geometry(key)
  elif name in ['midnight','brass','iron']:
   p=m.triangles_center;mask=(p[:,2]>3.75)&(p[:,1]<-.68*h)&(abs(p[:,0])<.53*w)
   if name=='brass':mask&=(p[:,2]>5.24)&(p[:,2]<5.318)&(abs(p[:,0])<.525*w)
   if mask.any():removed+=mask.sum();m.update_faces(~mask);m.remove_unreferenced_vertices()
 assert removed>800,(k,removed)
 out='/workspace/bores'+k+'.glb';sc.export(out);return k,re.search('cdn/value.*?glb',subprocess.check_output(['spawn','upload',out],text=True))[0]
with concurrent.futures.ThreadPoolExecutor(3) as pool:r=list(pool.map(work,names))
for k,url in r:
 p=Path(k+'.js');p.write_text(re.sub('cdn/value.*?glb',url,p.read_text()));print(k)
