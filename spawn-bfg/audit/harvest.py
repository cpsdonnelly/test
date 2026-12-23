# Harvester 7046. +z towards the open jaws. Drawing scaled from 570 to 285.
from corsairGlass import *
from blackChoir import install
M['copper']=tr.visual.material.PBRMaterial(name='copper',baseColorFactor=[226,143,74,255],metallicFactor=.48,roughnessFactor=.37)
def hull(c,pts):put(c,tr.convex.convex_hull(np.array(pts)))
def wing(s):
 def p(t,u,d):return [s*(37+t*16+d),s*(5+55*t),-3+u*(10+t*12)-t*3]
 def slab(c,a,b,w,r,k):hull(c,[p(t,u,d) for t in [a,b] for u in [-w,w] for d in [r,k]])
 slab('keel',0,1,1,-3,3)
 for side in S:
  for u in S:hull('plate',[p(t,q,d*side) for t in [0,1] for q in [u*.84,u] for d in [2,4]])
  slab('iron',.06,.95,.46,3*side,4*side);slab('rib',.11,.9,.33,3.8*side,4.6*side)
  for a in [.21,.61]:
   slab('keel',a-.02,a+.21,.29,4.5*side,5*side);slab('copper',a,a+.19,.235,4.9*side,5.5*side)
  for t in [.32,.5,.72]:
   for u in S:hull('bronze',[p(t+e,u*q,d*side) for e in [-.012,.012] for q in [.44,.73] for d in [2.9,3.4]])
 for t in [.1,.94,1]:box('rib' if t!=.94 else 'iron',*p(t,0,0),11,3.3,24+22*t,1.1)
def sickle(s):
 def p(t,u,y):
  a=t*2.15;r=48+u*(10-8*t**2);return [s*r*sin(a),y-4+6*t*t,79-r*cos(a)]
 def curve(c,a,b,w,l,h):
  for j in range(4):hull(c,[p(t,u,y) for t in [a+(b-a)*j/4,a+(b-a)*(j+1)/4] for u in [-w,w] for y in [l,h]])
 curve('keel',0,1,1,-2,2)
 for j in range(8):
  a=j/8+.002;b=(j+1)/8-.002;curve('plate',a,b,.97,1.1,3);curve('iron',a+.004,b-.004,.65,2.9,3.6)
  if j in [1,3,5]:
   x,y,z=p(a+.06,0,3.3)
   with at(x,y,z):lathe('rib',0,0,0,[(0,5-j*.38),(6,1)],False,4);gem('copper',0,5,0,1.2,1.7,1.2,8)
def harvest():
 P.clear()
 for c,y,h,w,d in [('iron',-6,6,60,65),('rib',-1,3,68,65),('keel',2,5,66,63),('plate',6,4,63,62),('iron',10,3,54,58),('rib',13,2,43,49),('keel',15,1.5,38,44)]:tile(c,0,13,w,d,y,y+h,6,.58)
 for j in range(3):tile('bronze' if j%2 else 'copper',0,25,17-j*4,17-j*4,16+j*1.2,17.4+j*1.2,1,.23)
 for s in S:
  # matched pair at port and starboard, opening up and down
  for flip in [True,False]:
   with at(flip=flip):wing(s)
  for j in range(4):box('plate',s*(30+j*2),-3+j*3,1,19,2,47-j*2)
  sickle(s);box('iron',s*13,-2,37,14,12,17)
  for j in range(3):box('rib',s*(7+j*8),4,44,6,7,5)
  for y in [-3,3]:box('plate',s*4,y,-75,3,2.2,125)
 for j in range(13):
  z=-18-j*10;box('iron',0,0,z,12,8,3)
  if j in [0,6,12]:box('rib',0,0,z,14,10,6);box('keel',0,0,z,15,11,2.8)
 for j in range(4):
  with at():
   start={c:len(v) for c,v in P.items()};hull('iron',[[x,y,z] for x in [-2,2] for y,z in [(0,-137),(7,-142),(16,-156),(16,-169),(0,-175)]])
   for x in S:
    box('copper',2.1*x,9,-161,.8,5,10);box('plate',2.2*x,14,-162,1,2,12)
   for c,v in P.items():
    for m in v[start.get(c,0):]:m.apply_transform(tr.transformations.rotation_matrix(j*pi/2,[0,0,1]))
 tube('rib',0,0,-177,5,39);tube('ink',0,0,-178,4,3);tube('glass',0,0,-179,2,2)
 sc=tr.Scene()
 for c,v in P.items():
  m=tr.util.concatenate(v);m.visual=tr.visual.TextureVisuals(material=M[c]);sc.add_geometry(m,geom_name=c)
 sc.apply_translation(-sc.bounds.mean(0));sc.apply_scale(.8/sc.extents[2]);path='/workspace/harvest.glb';sc.export(path);return 'scythe',sc.extents.round(7).tolist(),path
if __name__=='__main__':install([harvest()])
