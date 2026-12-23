from voidFoundry import *

def laser():
 drum('bronze',0,3,7);box('iron',0,6,0,13,9,14,2);box('ivory',0,10,0,12,2.5,11)
 lathe('keel',0,6,0,[(4,3.9),(11,3.9),(12,2.6),(24,2.3),(25,3),(29,3)],True,16)
 for z in [8,13,23,28]:tube('gold',0,6,z,3.55 if z>9 else 4.4,1.55)
 tube('ink',0,6,29,2.32,.7);tube('glass',0,6,29.7,1.3,.33)
def spindle(size):
 with at(scale=size):
  lathe('iron',0,0,0,[(-59,.22),(-44,4),(-42,6),(-34,6),(-31,8),(-28,8),(-26,5),(-21,5),(-16,10),(-9,12),(-5,15),(7,15),(10,12),(14,12),(18,7)],False,12)
  for y,r in [(-44,5),(-32,9),(-16,12),(-5,17),(6,17),(12,14)]:drum('gold' if y in [-44,-5,12] else 'plate',y,2.6,r,n=12)
  for y in (-36,-13,2,10):drum('lamp',y,1,6.25 if y<-30 else 11.8 if y<0 else 15.25 if y==2 else 12.4,n=12)
  with at(0,17):crown(24,7)
def platform(k):
 torp=k=='otorp';macro=k=='wplat'
 # Three pylons around the central spindle. The outer triangle is open.
 spindle(.85 if macro else 1)
 for a in range(3):
  with at(turn=2*pi*a/3):
   d=68 if macro else 61
   box('iron',0,0,d/2,8,5,d);box('plate',0,3,d/2,5,2,d)
   for x in [-3,3]:beam('bronze',(x,-8,10),(x,-2,d-9),1.12)
   with at(0,0,d,scale=1.04 if macro else .68):
    spindle(1)
    if macro:
     drum('keel',-8,9,17,23,12);drum('plate',1,5,24,n=12);drum('gold',6,1.8,23,n=12)
     for b in [-1,1]:
      with at(turn=b*.59):
       with at(0,7,18,scale=1.35):gun()
    if torp:
     for x in [-7,7]:
      box('plate',x,0,22,15,17,20,2);box('bronze',x,0,32,14,15,2,1.5);tube('ink',x,0,33,6,1,n=16);tube('iron',x,0,34,4.85,.3,n=16);tube('ink',x,0,34.25,3.95,.21,n=16)
 if not torp and not macro:
  with at(0,0,0,turn=pi/3):
   box('iron',0,6,14,17,11,14)
   with at(0,9,20,scale=1.25):laser()

def station(dock):
 # Flattened faceted dome over an open equatorial service deck.
 spindle(1.38)
 lathe('keel',0,0,0,[(-38,16),(-30,27),(-26,49),(-22,60),(-18,61),(-16,43),(-10,38),(-4,38),(-1,55),(7,55),(19,44),(24,27),(30,25),(36,12)],False,24)
 for y,r,s,h,c in [(-31,32,45,4,'plate'),(-23,62,63,3,'bronze'),(-18,59,53,3,'iron'),(-9,39,39,2,'lamp'),(1,55,55,3,'gold'),(12,53,43,9,'plate'),(21,44,34,3,'bronze'),(27,31,27,5,'iron'),(33,21,19,2,'gold')]:drum(c,y,h,r,s,24)
 with at(0,33,0):crown(30,11)
 for j in range(8):
  with at(turn=j*pi/4):
   if j%2==0:
    box('iron',0,6,53,27,21,21,3);bay(0,5,64,24,15)
    if dock:
     for a in [-1,1]:
      box('iron',a*14,-2,77,6,7,40);box('gold',a*14,2,85,5,2,23);box('plate',a*14,5,94,9,12,8)
    else:
     with at(0,15,49,scale=.64):crown()
   else:
    with at(0,0,40):
     sidePanel=Polygon([(-19,-9),(19,-9),(17,17),(8,33),(-8,33),(-17,17)])
     start=len(P['blue']);pad('blue',sidePanel,-3,19,1.5)
     for m in P['blue'][start:]:m.vertices[:,1]-=np.maximum(m.vertices[:,2]-6,0)*np.maximum(m.vertices[:,1],0)*.031
    for x in [-11,11]:beam('bronze',(x,21,44),(x,0,69),1.5)
    with at(0,19,39):gun()
   if not dock:
    with at(0,-20,51,scale=.88):gun()
   with at(0,19,28,scale=.8):crown()
   with at(0,-25,34,scale=.61,flip=True):crown()
 if not dock:
  for j in range(3):
   with at(turn=j*pi*2/3+pi/8):
    box('iron',0,2,60,15,16,16)
    with at(0,8,63,scale=.87):laser()

def fortress(active):
 # Twin bastion plates, hollow opposed drums around the warp gun deck.
 core='rock' if active else 'iron'; edge='violet' if active else 'bronze'; light='amethyst' if active else 'lamp'
 drum(core,-24,48,15,n=16);drum('keel',-9,18,19,n=16);drum(edge,-4,8,20,n=16)
 for flip in [False,True]:
  with at(flip=flip):
   drum('ink',13,5,24,39);drum(edge,17,2,43,n=8);drum(core,19,12,46,43,8);drum('onyx',30,5,43,34,8)
   with at(turn=pi/4):
    drum('rock',34,36,36,.12,4);drum(edge,49,3,21.5,18.5,4)
    if active:drum(light,46,1.5,24.5,23,4)
   for i in range(4):
    with at(turn=i*pi/2):
     box(core,0,26,52,26,13,66,2);box(edge,0,20,52,29,2,63)
     box('onyx' if active else 'plate',0,32,51,22,3,53)
     for x in [-11,11]:box(light,x,33,49,1.4,1.1,40)
     for z in [38,62]:box(edge,0,26,z,30,17,3,1)
     # octagonal, flared end citadels
     with at(0,0,83,turn=pi/8):
      drum('ink',14,3,19,21,8);drum(edge,17,2,21,n=8);drum(core,19,13,21,15,8);drum('onyx' if active else 'plate',31,4,16,13,8)
      drum(light,22,1.3,20,n=8)
     if not active:
      bay(0,25,101,21,10)
      with at(0,34,84,scale=.89):gun()
      for x in [-12,12]:
       with at(x,30,79,scale=.6):crown()
      if not flip:
       with at(0,34,47,scale=.88):laser()
       with at(0,34,68,scale=.6):gun()
     else:
      drum('onyx',34,3,13,10,8)
      with at(0,34,83):drum('rock',0,6,13,.4,8)
      for x in [-10,10]:beam('violet',(x,32,84),(x,19,103),1.15)
    with at(turn=i*pi/2+pi/4):
     box(core,0,25,40,22,12,29,2);box(edge,0,26,54,23,10,3)
     if not active:
      with at(0,30,43):gun()
 for i in range(8):
  with at(turn=i*pi/4):
   tube('ink',0,0,13,6,25,5,12);tube(edge,0,0,24,7,4,n=12)
   lathe(core,0,0,0,[(35,5),(37,7),(47,7),(49,5),(86,4.4),(90,4.8),(100,4.8)],True,12)
   for z in [38,46,84,98]:tube(edge,0,0,z,7.35 if z<50 else 5.35,1.9,n=12)
   tube('ink',0,0,100,4.2,.3);tube(light,0,0,100.3,3.1,.4)
   if active:
    box(light,0,4.86,67,2,.6,35);tube(light,0,0,88,5,2.3,n=12)
   else:
    for x in [-5,5]:box('plate',x,0,63,2,6,30)

def make(k):
 if k in ['blackstone','dormant490']:fortress(k=='blackstone')
 elif k in ['dock504','station504']:station(k=='dock504')
 else:platform(k)
