from voidFoundry import *
# Common hull frame: 160 units. Keel fins cut to the old transport profile.
def side(c,points,x,w,b=.55):
 p=Polygon(points);inside=p.buffer(-b,join_style=2);layers=[]
 for dx,q in [(-w/2,inside),(-w/2+b,p),(w/2-b,p),(w/2,inside)]:
  layers.extend([[x+dx,y,z] for z,y in q.exterior.coords[:-1]])
 put(c,tr.convex.convex_hull(np.array(layers)))
def bow(tall=False):
 # Narrow stem with curved sheer and brass shoe; fitted plate over the shoulders.
 for c,lo,hi,lift in [('bronze',-13,-10,1),('ivory',-10,6,0),('gold',5,7,.65),('plate',7,15,0)]:
  pts=[]
  for y in [lo,hi]:
   f=78-.44*(y+13)-.013*(y+13)**2+lift
   for a in [-1,1]:
    for x,z in [(0,f),(4,f-1),(9,f-6),(12,53),(11,45),(0,45)]:pts.append([a*x*(1-.007*y)+a*lift,y,z])
  put(c,tr.convex.convex_hull(np.unique(pts,axis=0)))
 for a in [-1,1]:
  box('bronze',a*12,0,46,2,27,3);box('gold',a*12.8,1,46,1.4,8,5)
  beam('gold',(a*10,14,51),(a*13,-11,56),.95)
 box('iron',0,-14,54,11,4,15);box('gold',0,-16,54,8,1.7,10)
 box('iron',0,15,49,12,3,11)
 if not tall:box('bronze',0,17,48,7,2,4)
def engine(fast=False):
 box('keel',0,0,-57,23,23,35,2)
 for a in [-1,1]:
  side('iron',[(-73,-7),(-63,-29),(-47,-33),(-44,-6)],a*6,7)
  side('plate',[(-66,-10),(-61,-25),(-49,-29),(-48,-10)],a*9,2)
  box('gold',a*10,-18,-51,1.9,15,2)
  for y in [-7,0,7]:box('plate',a*11.4,y,-57,5,5.6,28,1)
  for y in ([-5,5] if fast else [0]):
   x=a*6;r=4.7 if fast else 5.65
   lathe('iron',x,y,0,[(-81,r),(-79,r+.35),(-76,r-.6),(-72,r+.6)],True,20)
   tube('bronze',x,y,-81.3,r+.1,1.7);tube('ink',x,y,-81.5,r*.84,.4);tube('plasma',x,y,-81.7,r*.67,.36);tube('lamp',x,y,-81.8,r*.37,.27)
 for z in [-70,-45]:box('bronze',0,0,z,29,25,2.5)
 box('iron',0,12,-57,17,3,23);box('plate',0,14,-56,10,1.6,22)
 for i in range(4):box('keel',0,15,-63+i*4,8,1,2)
def bridge(z,h):
 with at(0,h,z):
  box('iron',0,3,0,12,9,9);box('bronze',0,7,0,17,2,10);box('keel',0,9,0,15,3,9)
  box('lamp',0,9,0,15.3,1.2,9.3);box('rib',0,11,0,17,2,10)
  with at(0,12,0):crown(9,3)
  for a in [-1,1]:beam('gold',(a*6,11,0),(a*6,16,0),.6)
def hold(z,w,h,d,color):
 box('keel',0,0,z,w-1,h-2,d,1.6);box(color,0,.8,z,w,h,d-1,1.8);box('rib',0,h*.5,z,w*.76,2,d*.75)
 for a in [-1,1]:
  box('iron',a*w*.498,0,z,1,h*.67,d*.58)
  box('bronze',a*w*.512,0,z,1.1,h*.78,1.25)
 box('bronze',0,-h*.5+.7,z,w+.8,2,d)
def make(k):
 heavy=k=='bulk500';fast=k=='clip500';fire=k=='fire503';armed=k=='armed500';carrier=k=='escort501';esc=k=='sysesc'
 bow(armed or carrier or heavy)
 if not esc:engine(fast)
 box('keel',0,0,1,14,11,98);box('plate',0,-7,1,17,4,98);box('iron',0,6,1,15,3,98)
 for z in [-39,42]:box('iron',0,0,z,23,21,6);box('gold',0,0,z,24,22,1.7)
 if heavy:
  side('iron',[(-44,-8),(-15,-21),(24,-21),(44,-7)],0,16);box('bronze',0,-19,4,18,2,48);box('plate',0,-22,9,9,4,28)
  for i in range(5):hold(-34+i*10,27,23,9.9,'plate' if i%2==0 else 'blue')
  bridge(-25,12)
  for a in [-1,1]:
   for i in range(3):
    with at(a*10,0,15+i*9,a*pi/2):
     box('iron',0,0,0,8,19,8);box('bronze',0,0,4,8,15,1.6);box('ink',0,0,5,7,12,1.2)
     for y in [-2.9,2.9]:tube('plate',0,y,5,1.9,5);tube('keel',0,y,10,1.4,.25)
  with at(0,16,48,scale=1.18):gun()
 elif carrier:
  box('iron',0,0,1,24,26,80,2);box('plate',0,12,1,27,3,82);box('bronze',0,-12,1,27,3,82)
  for a in [-1,1]:
   with at(a*12,0,0,a*pi/2):
    box('keel',0,0,0,76,21,3)
    for z in [-27,-9,9,27]:bay(z,0,1,16,14)
    box('ivory',0,9,1,75,2,4)
  for z in [-28,-5,18,35]:
   box('plate',0,15,z,22,5,4);box('bronze',0,19,z,5,6,4);box('keel',0,22,z,5,1,4)
  bridge(-39,12)
  with at(0,16,48,scale=1.4):gun()
 elif esc:
  box('iron',0,0,-17,26,23,95,3);box('bronze',0,10,-12,28,3,89);box('plate',0,-10,-13,28,3,86)
  box('keel',0,0,-68,22,17,18,2)
  for a in [-1,1]:
   tube('bronze',a*5.6,0,-81,5,6);tube('ink',a*5.6,0,-81.2,4.2,.6);tube('plasma',a*5.6,0,-81.5,3,.6)
   side('plate',[(-46,-9),(-38,-24),(-21,-32),(-18,-9)],a*7,6)
   for j in range(7):
    z=-52+j*12;box('plate',a*13,0,z,3,17,10);box('keel',a*14.5,0,z,1,12,7)
    for b in [-1,1]:beam('gold',(a*15,b*4,z-2.6),(a*15,-b*4,z+2.6),.64)
  bridge(-45,11)
  for z in [-21,1,23]:
   with at(0,11,z,scale=1.1):gun()
  with at(0,16,48):crown(11,3.5)
 else:
  n=7 if fire else 5;step=76/n
  for j in range(n):
   z=1+(j-(n-1)*.5)*step
   if fire:
    for a in [-1,1]:
     with at(a*6.5,0,z):
      lathe('rust',0,0,0,[(-10,3.8),(-8,5),(10,5),(13,4),(14,2.6)],False,12)
      for y in [-6,7]:drum('gold',y,1.8,5.15,n=12)
      drum('keel',13,2,2.7,n=12)
   else:hold(z,19 if fast else 22,17 if fast else 20,step-1.3,'blue' if fast else 'plate' if not armed else 'jade')
  bridge(-38,10 if fast or armed else 7)
  if not fire and not fast:
   with at(0,16,48,scale=1.22 if armed else .87):gun(3 if armed else 2)
  elif fire:
   with at(0,16,49):crown(9,3.5)
  if fast:
   for a in [-1,1]:box('gold',a*10,-7,0,2,2,78)
