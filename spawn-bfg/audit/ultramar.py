# 7031/29/27. Cobalt chapter. All stations follow the drawings, positive z to the bow.
from argent import *
import argent
import math
from blackChoir import install,cf
marine='nova gladius hunter smSword smFirestorm smstrike smWing2532 vanguard smbarge ultima476 venerableAft venerableLine venerableLong strikeFish strikeBomb strikeFishWing strikeBombWing'.split()
commerce='rtcarrier rtmonitor rtcarrack tankCarrack rtsloop clipSloop rtcaravel'.split()
aliens='fra509 stry509 rtcutter cutterFish492 pthCutter nekCutter fraCutter'.split()
for c,v in dict(cobalt='26569D',ocean='14315E',blueLight='4887CD').items():M[c]=tr.visual.material.PBRMaterial(name=c,baseColorFactor=[*bytes.fromhex(v),255],metallicFactor=.36,roughnessFactor=.38)

def chapter(x,y,z,r,skull=False):
 for s in [-1,1]:
  with at(s*x,y,z,s*pi/2,scale=r/20):
   tube('dark',0,0,-7,20,8,n=32);tube('gold',0,0,.6,19,2,n=32);tube('ocean',0,0,2,17,2,n=32)
   if skull:
    tube('pearl',0,2,4,11,1.9,n=16);block('pearl',0,-6,5,13,10,2)
    for a in [-1,1]:tube('night',a*5,1,5.7,3.4,.8,n=12)
   else:
    for j in range(24):
     q=lambda a:[10*cos(a),10*sin(a),5]
     beam('pearl',q(pi*(.78+j*.06)),q(pi*(.78+(j+1)*.06)),2.6,8)
    for a in [-1,1]:block('pearl',a*9,7,5,9,4,3)

def destroyer(k):
 argent.seal=chapter
 escShip('gk'+k)
 for a,b in [('grey','ocean'),('silver','cobalt'),('pearl','blueLight')]:
  for m in P[a][:]:
   if m.bounds[1,1]<23 and m.bounds[0,1]>-20 and m.extents.max()<14:continue
   P[a].remove(m);put(b,m)

def spires(z,y,h,r):
 with at(z=z,y=y):
  drum('ocean',-1,.5*h,r*1.25,r*1.03,8);drum('gold',.47*h,.06*h,1.12*r,n=8);drum('cobalt',.53*h,.33*h,.95*r,.9*r,8);drum('lamp',.72*h,.06*h,.96*r,n=8);drum('silver',.86*h,.14*h,.9*r,.06,8)

def rapid(k):
 lance=k=='smFirestorm';w=24
 block('dark',0,0,-18,38,31,212,5);block('cobalt',0,2,-75,50,43,115,5)
 for x in [-11,11]:
  for y in [-10,10]:
   tube('grey',x,y,-148,10,52);tube('gold',x,y,-148,10.2,4);tube('plasma',x,y,-150,8.5,3);tube('lamp',x,y,-150.3,6.1,2)
 for s in [-1,1]:
  side('cobalt',s*12,[(-128,-11),(-107,-47),(-87,-47),(-75,-11)],9)
  block('gold',s*12,-45,-97,10,3,21)
  for z in [-118,-103,-88,-73,-58,-43,-28]:
   block('grey',s*24,0,z,7,30,13);block('ocean',s*28,0,z,3,23,10);block('gold',s*29,10,z,3,3,11)
  for y in [-11,-5]:tube('silver',s*18,y,-28,2,94)
  block('ocean',s*30,0,-99,8,15,87,2);tube('ink',s*30,0,-66,5,12)
 block('grey',0,21,-68,43,12,66,3);block('gold',0,28,-68,44,3,64);block('lamp',0,31,-68,39,4,58);block('cobalt',0,35,-68,45,5,63)
 spires(-77,36,27,8);spires(-55,36,19,7)
 for s in [-1,1]:
  with at(x=14*s):spires(-72,36,19,4)
 with at(y=15,z=29,scale=.79):organ(0,4,False,2)
 if not lance:
  block('grey',0,20,-3,22,13,22,3)
  with at(y=25,z=-3,scale=.79):organ(0,6,False,2)
 hull('cobalt',[(40,23,-21,23),(63,25,-25,22),(92,21,-25,3),(119,10,-24,-16),(136,3,-23,-21)])
 for s in [-1,1]:
  side('blueLight',s*21,[(42,20),(62,21),(96,-4),(112,-20),(43,-20)],5)
  line('gold',s*24,[(43,20),(62,21),(96,-4),(112,-20),(43,-20)],2)
 if not lance:tube('gold',0,-21,112,3.8,38,1)
 else:
  tube('dark',0,-23,54,9,50);tube('gold',0,-23,100,8,6);tube('grey',0,-23,106,6,42,4);tube('gold',0,-23,141,5,7);tube('glass',0,-23,148,3,.6)

def face(z,number,bays,barge=False):
 # The flight doors sit above two rows of torpedoes, both decks face dead ahead.
 w=39 if barge else 34
 block('ocean',0,-5,z-43,w*2,46,86,6)
 for s in (-1,1):
  outline=[(-95,23),(-35,23),(-30,14),(-3,10),(0,-12),(-27,-14),(-50,-29),(-87,-29),(-95,-14)]
  with at(z=z):
   side('cobalt',s*w,outline,9);line('gold',s*(w+5),outline[:5],1.9);line('blueLight',s*(w+5),outline[4:],1.8)
   for i in range(3):block('silver',s*(w+5),6-i*4,-64,4,3,41-9*i)
   tube('gold',s*(w-5),-18,-37,2.3,53,1.2)
 if barge:
  for s in [-1,1]:
   for i in range(4):block('silver',s*(w+5),-6,z-83+12*i,7,41-i*3,7)
  block('gold',0,21,z-33,9,4,125);block('dark',0,17,z-25,13,5,110)
 else:chapter(w+8,-6,z-62,16)
 if bays:
  step=(2*w-6)/bays
  for i in range(bays):bay((i-(bays-1)*.5)*step,-1 if not number else 6,z-1,step-1,22 if not number else 16)
 if number:
  for y in (-20,-8):
   for i in range(number//2):
    x=(i-(number//2-1)*.5)*17;tube('dark',x,y,z-3,6.6,5);tube('gold',x,y,z+1,6.1,2);tube('ink',x,y,z+2.9,4.8,.5)
 else:block('silver',0,-20,z,28,6,34,2)

def afterbody(big,van=False):
 width=48 if big else 53
 hull('dark',[(-284,width,-37,39),(-241,width+3,-51,46),(-137,width,-47,41),(-80,34,-33,29),(168,27,-14,15)])
 for x in [-22,22]:
  for y in [-22,22]:
   lathe('grey',x,y,-298,[(0,19),(8,20),(14,15),(39,18),(50,19)],True,20)
   for z,r,c in [(-298,20,'gold'),(-300,16,'plasma'),(-301,11,'lamp')]:tube(c,x,y,z,r,3)
 for s in [-1,1]:
  for i in range(4):
   block('ocean',s*width,i*20-29,-242,12,18,76,2);block('silver',s*(width+6),i*20-29,-242,4,4,59)
  for z in [-283,-252,-216,-125]:block('grey',s*width,1,z,18,89,7)
  for y in [-16,-9,-2,5]:tube('gold' if y==-9 else 'grey',s*37,y,-166,3.3,159)
  p=-173 if big else -217
  with at(z=p):
   side('cobalt',s*55,[(-35,49),(37,49),(37,-18),(22,-56),(-16,-56),(-35,-32)],12)
   block('gold',s*62,-1,0,5,85,5);block('silver',s*62,-1,0,5,5,65)
   for j in range(3):block('gold',s*63,41-j*4,0,4,3,55-j*13)
  for z in [-115,-100,-85,-70,-55,-40,-25]:
   block('cobalt',s*34,12,z,10,27,13,1.4);block('lamp',s*39,13,z,2,7,4)
  if big:side('grey',s*38,[(-284,-19),(-218,-62),(-169,-62),(-158,-27)],24)
 chapter(64,0,-173 if big else -217,23,van)
 block('cobalt',0,39,-148,92,31,174,5);block('gold',0,55,-145,94,4,160);block('ocean',0,61,-134,79,10,134);block('lamp',0,61,-134,80,4,135);block('cobalt',0,68,-134,85,6,137)
 for z,h,r in [(-194,22,7),(-164,34,9),(-129,47,15),(-93,24,11)]:spires(z,69,h,r)
 for s in [-1,1]:
  with at(x=s*29):
   for i in range(4):spires(-176+i*28,69,21+7*(i%2),8)
 if big:
  spires(-276,36,53,7);block('cobalt',0,-38,-110,55,56,35,3);block('gold',0,-63,-108,62,5,39)
  for x in [-18,0,18]:taper('grey',[x,-62,-111],[x,-87 if x else -106,-111],7,2)
 else:
  block('ocean',0,49,-58,32,27,68,3);block('gold',0,61,-58,34,4,69)
  for i in range(4):spires(-81+i*13,60,46+i*12,7)
  for s in [-1,1]:
   for z in [-162,-138,-114,-90]:
    block('grey',s*45,0,z,15,67,20,3);block('ocean',s*52,0,z,6,54,16);block('gold',s*55,2,z,4,19,15)
   if not van:
    tube('dark',s*30,-49,-192,12,141);tube('silver',s*30,-49,-156,15,78)
    for z in [-167,-92]:tube('gold',s*30,-49,z,16,7)

def flagship(k):
 big=k in ['smbarge','ultima476'];van=k=='vanguard';wing=k=='smWing2532' or k.endswith('Wing');ultima=k=='ultima476'
 afterbody(big,van)
 block('dark',0,0,60,64,33,262,4);block('grey',0,17,74,64,9,236,2)
 if big:
  for z,y in [(10,44),(98,25)]:
   block('ocean',0,(y+16)/2,z,35,y-10,36,2);organ(z,y,False,3)
  if ultima:
   for s in [-1,1]:
    block('cobalt',s*32,0,71,18,46,194,3)
    for z in [-4,46,96,146]:
     with at(41*s,0,z,turn=s*pi/2):
      block('grey',0,0,2,43,38,14,3);block('gold',0,14,10,38,4,3)
      for y in [-7,6]:tube('dark',0,y,8,7,21,6);tube('gold',0,y,23,7,5);tube('ink',0,y,28.9,4,.3)
  else:battery(-18,167,5,42,'cobalt')
  face(260,6,2 if ultima else 3,True)
 else:
  if wing:
   for s in [-1,1]:
    with at(s*36,0,64,turn=s*pi/2):
     block('ocean',0,0,0,171,47,23,4);bay(0,-2,12,151,31);block('cobalt',0,17,13,160,10,26,2)
     for x in [-74,-64,64,74]:block('gold',x,23,13,6,3,26)
  else:battery(-14,158,5 if van else 4,40,'cobalt')
  if k.startswith('strikeBomb'):
   face(250,0,0)
   block('ocean',0,-5,246,55,27,21,3)
   for x in (-17,0,17):
    tube('grey',x,-4,254,8,33,6);tube('gold',x,-4,279,7,6);tube('ink',x,-4,286,5,2)
  elif k.startswith('strikeFish'):face(250,6,0)
  else:face(250,4 if van else 0,1 if van else 2)
  if not van:block('dark',0,18,185,37,17,38,2);organ(185,28,False,3)
  else:
   for x in [-9,9]:
    with at(x,19,185):crown(18,5)

def veteran(k,sc):
 # The three unnamed p137 conversions use existing battle-, heavy and grand cruiser masters.
 ix=marine.index(k)-10
 source=['psalmhades','ventralarm396','beakavenger396'][ix]
 old=tr.load('/workspace/'+source+'.glb',force='scene',process=False)
 old.apply_translation(-old.bounds.mean(0));old.apply_scale(600/old.extents[2]);z=148 if ix==0 else 231
 for m in old.dump():
  c=m.visual.material.name
  if c in ['midnight','claret','blood','red','crimson']:m.visual.material.baseColorFactor=[36,75,143,255]
  if c=='warp':m.visual.material.emissiveFactor=[1,.24,.025]
  if m.bounds[0,2]>=z:continue
  if m.bounds[1,2]>z:
   q=tr.intersections.slice_mesh_plane(m,[0,0,-1],[0,0,z],cap=False);q.visual=tr.visual.TextureVisuals(material=m.visual.material);m=q
  sc.add_geometry(m)
 y=[0,-16,-11][ix]
 block('ocean',0,y,z,92,66,24,6);block('gold',0,y,z+9,94,68,6,2)
 with at(0,y,z+5):face(96,6,0)
 for s in [-1,1]:
  side('cobalt',s*42,[(-220,30),(-164,30),(-164,-41),(-192,-65),(-220,-41)],14)
 chapter(50,18 if ix==1 else -13,-192,19)
 with at(z=-162,y=17):
  block('ocean',0,10,0,44,26,73,4)
  for j in range(4):spires(-21+14*j,18,54+j*10,7)

def create(k):
 P.clear()
 if k in aliens:
  import strangers
  return strangers.ship(k)
 if k in commerce:
  import littleConvoy
  return littleConvoy.ship(k)
 sc=tr.Scene()
 if k in marine[:3]:destroyer(k)
 elif k in marine[3:5]:rapid(k)
 elif k.startswith('venerable'):veteran(k,sc)
 else:flagship(k)
 for c,v in P.items():
  if not v:continue
  m=tr.util.concatenate(v);m.visual=tr.visual.TextureVisuals(material=M[c]);sc.add_geometry(m,geom_name=c)
 sc.apply_translation(-sc.bounds.mean(0));sc.apply_scale(([.44]*5+[.78,.78,.74,1.12,1.26,.8,1.154,1.161,.78,.78,.78,.78])[marine.index(k)]/sc.extents[2]);path='/workspace/march'+k+'.glb';sc.export(path)
 return k,sc.extents.round(7).tolist(),path
if __name__=='__main__':
 with cf.ProcessPoolExecutor(5) as pool:entries=list(pool.map(create,marine+commerce+aliens))
 install(entries)
