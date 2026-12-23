import trimesh as t,glob,numpy as np
scene=t.Scene();mats={}
for k in ['06263','6e237']:
 for g in t.load(glob.glob('../value.'+k+'*')[0]).geometry.values():
  m=g.visual.material;n=m.name;mats[n]=m
  if k=='06263':g.update_faces(g.triangles_center[:,2]<3.28)
  else:
   g.update_faces(g.triangles_center[:,2]>=3.28)
   if n=='crimson':m.baseColorFactor=[245,144,9,255]
  if not len(g.faces):continue
  if n=='midnight':m.baseColorFactor=[102,6,3,255]
  if n=='brass':m.baseColorFactor=[107,86,69,255]
  g.remove_unreferenced_vertices();scene.add_geometry(g)
def rod(a,b,r,c):
 g=t.creation.cylinder(r,segment=[a,b],sections=10);g.visual=t.visual.TextureVisuals(material=mats[c]);scene.add_geometry(g)
for z,y,h in [(-3.6,2,4.4),(-5.5,.45,2.7),(1.6,.5,2.1)]:
 rod((0,y,z),(0,h,z),.054,'iron');rod((0,h,z),(0,h+.1,z),.058,'lantern')
 for i in range(4):
  v=h-.28-i*.29;rod((0,v,z),(0,v+.15,z),.095,'porcelain');rod((-.3,v,z),(.3,v,z),.036,'brass')
rod((0,-.71,5.26),(0,-.71,8.4),.045,'porcelain');rod((0,-.71,5.26),(0,-.71,6.8),.091,'iron')
for i in range(5):rod((0,-.71,5.55+i*.28),(0,-.71,5.63+i*.28),.112,'brass')
scene.apply_scale(.057);print(scene.extents);scene.export('/workspace/cmdStudy.glb')
