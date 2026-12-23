# Rogue Trader convoy elevations, 7023 & 7025. +Z forward. Fits: XR 05.
from warrantPlates import *
lengths=dict(rtcarrack=.7,tankCarrack=.7,rtmonitor=.46,rtcarrier=.46,rtsloop=.4,clipSloop=.4,rtcaravel=.38)

def arch(x,z,y,w,h,t,c):
 # Open gothic web between posts; y is the spring deck below the arch.
 a=w/2;b=a-t
 p=[(-a,0),(-a,h),(a,h),(a,0),(b,0),(b,h*.49),(.79*b,h*.69),(0,h-t),(-.79*b,h*.69),(-b,h*.49),(-b,0)]
 side(c,x,[(z+i,y+j) for i,j in p],t*1.6)

def house(z,y,c,w=62):
 with at(0,y,z,scale=w/62):
  block('iron',0,2,0,56,22,39,5);block('bronze',0,12,0,62,6,44,2)
  block('ink',0,19,0,57,11,39,3);block('lamp',0,19,0,58,4,40)
  for s in S:
   for x in (-18,-6,6,18):block('keel',x,19,s*20,2,10,2)
   block('keel',s*29,19,0,2,10,3)
  block('ivory',0,26,0,63,6,44,2);block(c,0,30,0,51,8,36,3)
  drum('bronze',33,6,15,11,10)

def carrack(tank):
 c='rust' if tank else 'jade'
 hull('iron',[(-276,36,-28,27),(-217,44,-36,35),(-164,40,-33,30),(-128,31,-42,18),(188,31,-43,16),(239,28,-33,16)])
 engines(-297,0,14,2);fin(-238,68,-24,52,c)
 block(c,0,25,-230,65,15,82,4);block('keel',0,12,-164,90,68,40,6)
 house(-164,44,c,44)
 with at(0,70,-164):crown(28,10)
 # Two separate slung holds; cargo version is see-through above the gun deck.
 for z in (-57,112):
  block('keel',0,-26,z,132,64,159,8);block('bronze',0,-54,z,133,7,158,2)
  block(c,0,49,z,136,24,159,6)
  for s in S:
   block('gold',s*61,57,z,5,6,151)
   for i in range(-2,3):
    with at(s*44,58,z+i*31):
     drum('iron',0,18,9,6,8);drum('bronze',15,4,7,n=8)
   for t in (-74,74):block('iron',s*62,0,z+t,24,118,12,3)
   if tank:
    block('iron',s*44,0,z,48,108,149,5)
    block('ink',s*68,24,z,5,42,137)
    for t in (-64,-2,64):block('ivory',s*69,2,z+t,10,103,12,2)
    for t in (-34,32):
     with at(s*69,24,z+t,s*pi/2):
      tube('bronze',0,0,0,18,6,n=12);tube('plate',0,0,5,15,5,12,12);tube(c,0,0,10,8,2,n=12)
    block(c,s*71,-12,z,12,28,143,3)
   else:
    for t in range(-60,61,20):arch(s*61,z+t,4,20,38,3,'rib')
    block('bronze',s*66,6,z,14,7,150)
    for t in (-51,-17,17,51):
     arch(s*68,z+t,-52,34,46,6,c)
     block('ink',s*66,-34,z+t,3,27,19)
   for t in (-40,40):
    with at(s*72,-10 if tank else -6,z+t,s*pi/2):
     tube('gold',0,0,-6,11,12,9,10);barrel(0,0,5,5,13)
 hull(c,[(190,38,-41,33),(223,49,-46,36),(257,42,-48,17),(282,26,-47,-7),(300,8,-44,-36)])
 for s in S:
  beam('gold',(s*48,-4,221),(s*43,-4,255),3);beam('gold',(s*43,-4,255),(s*8,-38,298),3)
  block('bronze',s*37,-31,224,13,24,39,4)
 block('iron',0,-46,238,66,13,77,4);turret(222,39,2)

def escort(carrier):
 c='jade' if carrier else 'red'
 engines(-297,0,24,2)
 hull('keel',[(-250,53,-47,46),(-191,63,-59,61),(-127,61,-52,55),(138,55,-49,51),(174,45,-53,48)])
 for s in S:
  block(c,s*52,0,-188,35,124,86,6)
  for z in (-219,-158):
   block('plate',s*69,0,z,13,132,15,3);block('gold',s*76,19,z,4,16,14)
  block('ink',s*70,0,-188,6,40,37,3)
  for y in S:block('bronze',s*74,y*13,-188,5,4,32)
  block('iron',s*47,53,2,39,13,257,4)
  block('gold',s*62,59,2,5,5,252)
  for i in range(4):arch(s*70,-91+62*i,25,62,30,6,'bronze')
 fin(-135,113,-43,118,c)
 with at(0,-45,94 if carrier else 4,flip=True):crown(80,14)
 # Broad arched brow, with a lance under the monitor only.
 beak([(131,-68),(131,65),(151,65),(173,53),(192,34),(207,6),(217,-29),(218,-68)],82,c)
 for s in S:
  block(c,s*62,-52,177,10,15,85,3);block('gold',s*63,0,144,10,129,8)
 block('iron',0,-69,182,97,17,94,5)
 if carrier:
  belt(-122,126,64,c,[10,10],59)
  turret(79,72,2,False,1.24);turret(-24,92,2)
  block(c,0,64,-184,98,18,105,4);palace(-145,81,c,.92)
  with at(0,71,-218):crown(99,12)
 else:
  # Four gun houses on the elevation; forward pair above the armoured hood.
  belt(-122,126,64,c,[7,7],54)
  block('keel',0,-69,205,50,32,67,6);tube('bronze',0,-68,224,17,25,13,12);barrel(0,-68,247,10,53,True)
  turret(154,69,2,False,1.1)
  block(c,0,68,-187,89,26,93,5);house(-176,85,c,84)
  for z in (-192,-157):
   with at(0,128,z):crown(48,8)
  with at(0,78,-225):crown(130,8)

def sloop(clip):
 c='jade' if clip else 'rust'
 hull('iron',[(-265,45,-54,41),(-199,65,-67,51),(-118,59,-62,42),(89,56,-55,39),(162,62,-53,63),(214,48,-47,37),(266,27,-33,10)])
 engines(-297,-1,19,2)
 side(c,0,[(-221,10),(-210,64),(-182,64),(-170,33),(71,34),(109,55),(159,56),(155,12)],119,3)
 house(-189,62,c,58)
 with at(0,95,-189):crown(70,8)
 for s in S:
  # Twin hinged towing braces, and low pressure cylinders slung under the waist.
  for u in S:
   beam('iron',(s*59,65*u,-278),(s*59,23*u,-192),10)
   beam('gold',(s*66,65*u,-278),(s*66,23*u,-192),4)
   beam('plate',(s*55,62*u,-279),(s*55,36*u,-244),7)
   with at(s*54,65*u,-278,s*pi/2):
    tube('bronze',0,0,-12,15,28,n=12);tube('ink',0,0,15,8,3,n=12)
  block('ivory',s*58,24,-31,10,16,285,3)
  block('bronze',s*62,0,-166,14,104,20,3)
  arch(s*65,-66,-47,122,62,11,'keel')
  x=s*56
  lathe('plate',x,-54,-161,[(0,15),(9,29),(26,35),(162,35),(181,29),(190,15)],True,16)
  for z in (-132,-76,-12):tube(c,x,-54,z,37,16,n=16);tube('gold',x,-54,z,38,4,n=16)
  line('bronze',s*55,[(10,-42),(64,5),(127,5)],6)
  block(c,s*51,8,142,26,68,66,9);block('ivory',s*63,8,142,11,46,47,5)
  block('iron',s*62,4,207,24,34,77,6)
  if clip:
   # Secondary reactor jackets fed by the long external trunk.
   with at(s*66,8,142,s*pi/2):
    tube('keel',0,0,-4,26,13,n=12);tube('glass',0,0,9,20,8,n=12);tube('bronze',0,0,16,22,8,17,12)
   with at(s*26,45,141):
    drum('keel',0,32,22,n=12);drum('glass',30,9,19,n=12);drum('gold',38,7,21,15,12)
  else:
   with at(s*68,8,142,s*pi/2):
    tube('bronze',0,0,-3,18,7,n=10);barrel(0,0,4,8,24)
   barrel(s*58,5,241,7,59)
 if not clip:turret(163,64,3)
 else:hull(c,[(215,46,-41,35),(261,35,-35,21),(291,12,-26,1)])

def caravel():
 # Broad engine collar and raised forward wheelhouse linked by a narrow cargo spine.
 hull('keel',[(-253,46,-41,38),(-199,60,-47,49),(-121,41,-20,23),(97,38,-21,24),(174,63,-38,36),(261,34,-35,8)])
 engines(-297,0,15,2)
 block('iron',0,0,-213,121,125,63,12);block('blue',0,0,-205,128,131,38,8)
 for s in S:
  block('bronze',s*64,0,-208,6,120,8)
  block('ivory',s*61,0,-210,14,14,59,3)
  tube('iron',s*24,29,-194,22,86,17,12)
  for z in (-107,-14,79):
   block('blue',s*25,-19,z,49,48,59,7);arch(s*50,z,-42,53,35,7,'plate')
   block('bronze',s*40,6,z,13,7,56)
  line('gold',s*40,[(-154,8),(125,8)],3)
 block('plate',0,22,-16,49,15,243,4)
 hull('blue',[(48,26,10,41),(114,52,10,62),(178,57,10,83),(209,39,6,59),(226,27,3,20)])
 house(162,77,'blue',67)
 for s in S:
  pts=[(115,-60),(136,13),(262,13),(300,-50),(262,-50),(248,-24),(187,-24),(173,-60)]
  side('iron',s*48,pts,47,4);side('ivory',s*72,Polygon(pts).buffer(-5,join_style=2),7)
  line('gold',s*76,[(225,9),(260,-47)],5)
  with at(s*76,-22,157,s*pi/2):
   tube('bronze',0,0,-3,19,6,n=10);tube('blue',0,0,2,14,5,n=10)
 block('keel',0,4,245,84,21,67,4);turret(245,18,2)

def ship(k):
 P.clear()
 if k in ('rtcarrack','tankCarrack'):carrack(k=='tankCarrack')
 elif k in ('rtmonitor','rtcarrier'):escort(k=='rtcarrier')
 elif k in ('rtsloop','clipSloop'):sloop(k=='clipSloop')
 elif k=='rtcaravel':caravel()
 else:raise KeyError(k)
 sc=tr.Scene()
 for c,parts in P.items():
  if not parts:continue
  obj=tr.util.concatenate(parts);obj.unmerge_vertices();obj.visual=tr.visual.TextureVisuals(material=M[c]);sc.add_geometry(obj,geom_name=c)
 sc.apply_translation(-sc.bounds.mean(axis=0));sc=sc.scaled(lengths[k]/sc.extents[2]);path='/workspace/march'+k+'.glb';sc.export(path)
 return k,sc.extents.round(7).tolist(),path
