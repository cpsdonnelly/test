# Forge plate 7019. Work in mm on the existing Imperial masters. The collar belongs
# between the weapon groups, not on top of a lance, nor tucked behind the drive wings.
from darkFoundry import *
from forgeSeal import stamp

def rebuild(sc,k):
 light='endeavour' in k
 offset=64.5615 if 'Nova' in k else 0
 for m in tr.load('/workspace/seal'+k+'.glb',force='scene',process=False).dump():
  c=m.visual.material.name
  m.apply_scale(1000)
  if c.endswith('Cog'):
   if light:continue
   keep=m.triangles_center[:,2]+offset>0
   if not keep.any():continue
   mat=m.visual.material;m=tr.Trimesh(m.vertices,m.faces[keep],process=False);m.remove_unreferenced_vertices();m.visual=tr.visual.TextureVisuals(material=mat)
  if light and c=='iron':
   q=m.triangles_center;keep=~((q[:,1]<-91.2)&(abs(q[:,0])>38.9)&(q[:,2]>-110)&(q[:,2]<11))
   mat=m.visual.material;m=tr.Trimesh(m.vertices,m.faces[keep],process=False);m.remove_unreferenced_vertices();m.visual=tr.visual.TextureVisuals(material=mat)
  v=m.vertices
  x,y,z=v.T;z=z+offset
  if not light:
   # Two outboard lance emplacements: slim their spacing to reclaim a third station.
   p=(z>=-55)&(z<161)&(y<-8)&(abs(x)>45)
   v[p,2]=-54+(z[p]+54)*.615-offset
   # Lower the bridge spires without touching the dorsal barrel.
   p=(z<0)&(y>73);v[p,1]=73+(y[p]-73)*.37
  else:
   p=(z<51)&(y>44);v[p,1]=44+(y[p]-44)*.39
  m.apply_scale(.001);sc.add_geometry(m)
 with at(z=-offset*.001,scale=.001):
  z=18 if light else 119;w=68 if light else 82;y=-51 if light else -44;r=31 if light else 37
  for s in [-1,1]:
   block('dark',s*(w-9),y,z,26,r*2+10,r*2+10,4)
   for d in [-1,1]:
    block('gold',s*(w+3),y+d*(r+4),z,7,4,r*2+11)
    block('gold',s*(w+3),y,z+d*(r+4),7,r*2+11,4)
  stamp(w+5,y,z,r)
  # Single central wing now inherited from the base light hull.
  if light:pass
  else:
   block('dark',0,32,151,60,38,57,5);block('gold',0,48,151,65,5,59,2)
