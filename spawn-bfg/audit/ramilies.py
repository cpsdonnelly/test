from voidFoundry import *
# Elevation in drawing pixels, origin (528,450). Build one quarter, then turn it.
def slab(c,x,y,z,w,h,d):
 m=tr.creation.box(extents=[w,h,d]);put(c,m.apply_translation([x,y,z]))
def panel(c,x,y,z,w,h,d):
 # pointed arch
 a=w/2;pts=[(-a,0),(a,0),(a,h*.66),(.68*a,h*.85),(0,h),(-.68*a,h*.85),(-a,h*.66)]
 put(c,tr.convex.convex_hull([[x+u,y+v,z+t] for u,v in pts for t in [0,d]]))
def rose(x,y,z,r):
 for c,s,t in [('bronze',1,0),('gold',.85,2),('ink',.71,3),('lamp',.5,4),('iron',.28,5)]:tube(c,x,y,z+t,r*s,2.3,n=12)
 for dx,dy in [(1,0),(0,1)]:slab('bronze',x,y,z+6,1.2+r*dx,1.2+r*dy,1)
def needle(x,y,z,h,r):
 with at(x,y,z):
  drum('gold',0,h*.18,r,r*.72,6);drum('keel',h*.17,h*.17,r*.72,n=6);drum('lamp',h*.3,h*.08,r*.78,n=6);drum('red',h*.38,h*.36,r,.8,6);drum('gold',h*.73,h*.27,.94,.12,5)
def lancet(x,y,z,w,h):
 panel('rib',x,y,z,w,h,2);panel('ink',x,y,z+1,w*.73,h-3,2)
 for s in [-1,1]:panel('lamp',x+w*s*.135,y+2,z+2,w*.17,h*.63,1.5)
def bastion(x,z,base,top,w):
 h=top-base;box('plate',x,base+h*.5,z,w,h,w,2)
 for y in [base+h*.25,top-7,top]:box('bronze' if y==top-7 else 'rib',x,y,z,w+3,4,w+3)
 for s in [-1,1]:
  slab('ivory',x+s*(w/2-2),top-h*.36,z+w*.49,4,h*.72,4)
  needle(x+s*(w/2-3),top,z+w*.39,35,4)
 lancet(x,top-h*.47,z+w*.5-.3,w*.56,h*.38)
 rose(x,base+h*.35,z+w*.5,w*.24)
 with at(x,top,z):drum('red',0,14,w*.68,1,4)
 needle(x,top+10,z,23,3)
def lance(x,y,z):
 with at(x,y,z):
  drum('bronze',0,4,14,n=10);box('iron',0,9,0,24,13,21,3);box('rib',0,15,0,22,4,22);slab('red',0,17,0,9,2,21)
  lathe('keel',0,9,8,[(0,6),(7,6),(9,4),(23,4)],True,10)
  tube('gold',0,9,16,5,3,n=10);tube('plate',0,9,28,5,6,n=10);tube('ink',0,9,34,3.5,.6,n=10)
# Cardinal inter-quadrant pier; steep prowed gate and underslung buttresses.
box('iron',0,-4,203,97,97,272,6)
box('plate',0,30,208,95,58,254,5)
box('keel',0,59,203,55,5,192)
for s in [-1,1]:
 for x in [17,24]:slab('gold' if x==24 else 'iron',s*x,62,207,2,2,184)
 for z in [155,187,219,251,283]:
  box('rib',40*s,53,z,21,26,10);slab('red',40*s,66,z,16,2,8)
  slab('lamp',10*s,62,z,6,1.5,3)
 for z in [304,333]:
  x=s*35
  box('rib',x,-13,z,28,130,27,3)
  for y in [-57,-12,12,42]:box('bronze',x,y,z,30,4,30)
  with at(x,-75,z,flip=True):crown(21,11)
  rose(x,-23,z+13,9);lancet(x,19,z+13,16,21)
  needle(x,51,z,30,5)
 box('plate',35*s,-108,276,30,83,34,4)
 for y in [-135,-98,-77]:box('bronze',35*s,y,276,32,5,35)
 for u in [-1,1]:slab('ivory',35*s+10*u,-111,293,4,68,5)
 with at(35*s,-147,276,flip=True):needle(0,0,0,18,9)
box('plate',0,-4,339,47,97,14,2)
panel('red',0,-4,345,48,72,6);panel('ivory',0,-6,350,42,55,3);panel('iron',0,-6,352,37,46,3)
rose(0,10,355,16)
for y in [-35,-10,16]:
 for x in [-41,41]:slab('gold',x,y,348,13,2,3)
for x in [-10,10]:lancet(x,-40,345,15,29)
box('keel',0,-58,325,48,12,46)
# axial heavy projector extending to 410px
lathe('iron',0,21,352,[(0,12),(10,12),(16,7),(44,6),(46,8),(55,8)],True,12)
for z in [363,386,403]:tube('gold',0,21,z,9,4,n=12)
tube('ink',0,21,407,6,3,n=12)
# Diagonal wall and stepped armour apron
with at(turn=pi/4):
 pad('iron',Polygon([(0,0),(-268,268),(268,268)]),-54,12,3)
 pad('plate',Polygon([(0,0),(-259,259),(259,259)]),11,19,3)
 pad('keel',Polygon([(0,0),(-222,222),(222,222)]),-74,-51,3)
 box('plate',0,-37,267,399,27,24,3)
 for y in [-51,-23]:box('rib',0,y,270,400,5,25)
 for x in [-151,-57,57,151]:
  slab('bronze',x,-37,280,86,22,4)
  for u in [-27,0,27]:
   a=x+u;slab('ink',a,-37,283,23,17,4)
   tube('iron',a,-37,284,8,14,6,8);tube('rib',a,-37,295,7,5,n=8);tube('ink',a,-37,300,4.5,.8,n=8)
  # launch gates
  box('plate',x,-2,268,83,41,21,4);slab('bronze',x,-4,279,74,29,4);slab('ink',x,-5,281,68,24,3)
  for u in range(-28,29,8):slab('lamp',x+u,4,283,4,2,2)
  for u in [-30,30]:slab('red',x+u,-7,283,4,17,2)
  box('rib',x,-18,288,79,5,31);box('iron',x,-15,289,62,2,26)
  for u in [-21,21]:slab('lamp',x+u,-14,288,2,1,22)
  beam('rib',(x,-71,205),(x,-51,268),5,6)
  with at(x,20,247):gun()
 for x in [-102,102]:
  bastion(x,245,-20,31,33)
 for x in [-176,-88,0,88,176]:
  with at(x,16,204):drum('iron',0,9,24,21,8);drum('rib',8,3,22,n=8)
  lance(x,27,204)
 for s in [-1,1]:
  for u in [64,123,154]:
   x=s*u;box('blue',x,24,166,26,13,57);slab('red',x,31,166,21,2,51)
   for z in [149,166,183]:slab('bronze',x,32,z,25,2,3)
# Nave and transept faces behind the pier
box('blue',0,44,99,311,58,55,4)
box('iron',0,76,91,284,48,53,4)
for y in [60,94,102]:box('rib',0,y,97,280,5,48)
for s in [-1,1]:
 bastion(s*134,117,16,137,34)
 for x in [70,87,104]:
  lancet(x*s,65,117,15,29);slab('ivory',s*x,112,113,9,24,12);needle(s*x,123,113,31,5)
 for x in [61,83,105]:
  beam('ivory',(s*x,65,126),(s*x,27,153),7,6);rose(s*x,49,127,7)
# Basilica's four bell towers, leaded drum and rotating ordnance represented under the hub
bastion(36,36,58,199,29)
for s in [-1,1]:
 bastion(s*31,69,66,144,21)
 lancet(s*14,80,80,17,26)
panel('red',0,97,79,42,43,5);rose(0,116,85,13)
lance(0,65,104)
# Repeat as rigid quarters
for c,v in list(P.items()):
 m=tr.util.concatenate(v);P[c]=[m]+[m.copy().apply_transform(tr.transformations.rotation_matrix(i*pi/2,[0,1,0])) for i in [1,2,3]]
box('plate',0,95,0,161,76,161,7)
drum('iron',122,16,56);drum('gold',136,5,50)
lathe('red',0,141,0,[(0,45),(11,42),(21,34),(27,23),(31,9)],False,24)
for i in range(12):
 with at(turn=i*pi/6):
  for p,q in [((0,141,45),(0,161,35)),((0,161,35),(0,172,9))]:beam('gold',p,q,1.65,6)
needle(0,172,0,32,8)
drum('bronze',-86,16,124,139);drum('iron',-103,18,104);drum('rib',-107,6,108)
for i in range(4):
 with at(0,-106,0,turn=pi/4+i*pi/2,flip=True):lance(0,0,78)
with at(0,-105,0,flip=True):
 drum('plate',0,24,58,47);drum('gold',22,5,50)
 for i in range(9):
  with at(turn=i*2*pi/9):
   with at(0,26,33):drum('bronze',0,6,9,n=10);drum('ink',5,2,7,n=10)
 crown(23,20)
s=tr.Scene()
for c,v in P.items():
 m=tr.util.concatenate(v);m.visual=tr.visual.TextureVisuals(material=M[c]);s.add_geometry(m,geom_name=c)
s.apply_translation(-s.bounds.mean(axis=0));s.apply_scale(.92/s.extents[0]);s.export('/workspace/ramilies.glb');print(s.extents)
