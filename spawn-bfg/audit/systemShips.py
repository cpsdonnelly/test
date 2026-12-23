import trimesh as t,glob,numpy as np
for k,name in [('06263','ringGuard'),('cccde','ringFish'),('bd9dd','ringControl')]:
 s=t.load(glob.glob('../value.'+k+'*')[0]);m={g.visual.material.name:g.visual.material for g in s.geometry.values()};tr=s.graph[s.graph.nodes_geometry[0]][0];o=t.Scene()
 for g in s.geometry.values():
  if name=='ringControl' and g.visual.material.name=='bore':
   g.update_faces(g.triangles_center[:,2]<3.9);g.remove_unreferenced_vertices()
  o.add_geometry(g,transform=tr)
 def add(g,c):g.visual=t.visual.TextureVisuals(material=m[c]);o.add_geometry(g,transform=tr)
 def cyl(a,b,r,c):add(t.creation.cylinder(r,segment=[a,b],sections=14),c)
 def box(p,d,c):add(t.creation.box(d).apply_translation(p),c)
 if name=='ringControl':
  z=4.36
  cyl([0,-.35,z],[0,-1.05,z],.55,'iron');cyl([0,-.87,z],[0,-1.02,z],.58,'brass');box([0,-1.22,z],[1.06,.56,1.12],'midnight')
  for i in [-1,1]:
   cyl([0,-1.23,z],[i*.63,-1.23,z],.25,'brass');x=i*.25
   for a,b,r,c in [(4.8,5.6,.215,'iron'),(5,5.2,.23,'brass'),(5.48,6.43,.155,'porcelain'),(6.16,6.48,.198,'brass'),(6.48,6.5,.143,'iron')]:cyl([x,-1.22,a],[x,-1.22,b],r,c)
 else:
  for z,sg in [(1.32,-1),(3.64,1)]:
   for y,h,r,c in [(.42,.65,.45,'iron'),(1,.17,.48,'brass'),(1.17,.28,.39,'midnight')]:cyl([0,y,z],[0,y+h,z],r,c)
   box([0,1.49,z],[.76,.36,.58],'porcelain');box([0,1.72,z],[.32,.16,.34],'iron');box([0,1.74,z+.17],[.22,.084,.03],'lantern')
   for i in [-1,1]:
    x=i*.26
    for y in [1.43,1.59]:
     cyl([x,y,z],[x+sg*.81,y+.19,z+.42],.069,'iron');cyl([x+sg*.67,y+.158,z+.35],[x+sg*.82,y+.193,z+.43],.083,'brass')
 o.export('/workspace/'+name+'.glb');print(name,o.extents)
