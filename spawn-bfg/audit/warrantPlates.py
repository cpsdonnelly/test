# Warrant of Trade. Elevations read left to right, all stations measured towards the bow.
from darkFoundry import *
lengths=dict(rtbrig=.72,rtgalleon=.8,rtgcarrier=.8,rtgrandbay=.92,rtgrand=.92,rtline=1.1,rtconveyor=1.1)
# belt ends, half-beam, bridge station, bridge base, deck enamel, broadside from aft
plans=dict(brig=(-145,165,49,-218,55,'red',[2]),grandbay=(-165,131,67,-198,66,'jade',[4,10]),galleon=(-78,145,55,-119,54,'red',[9,6]),grand=(-148,194,62,-91,46,'blue',[7,7,9]),line=(-157,154,64,-123,61,'jade',[7,6,9]),gcarrier=(-46,206,58,-126,70,'rust',[4,10]))
S=(-1,1)
def palace(z,y,c,sz=1):
 with at(0,y,z,scale=sz):
  block('keel',0,-2,0,80,36,54,6);block(c,0,14,0,86,8,59,3)
  block('gold',0,18,0,88,3,58);block('ink',0,24,0,81,11,53,4);block('lamp',0,24,0,82,4,54,1.8)
  block('ivory',0,30,0,87,5,58);block(c,0,35,0,75,8,46,3)
  for s in S:
   for j in range(-3,4):block('bronze',j*10,24,s*27,2,10,2)
   for j in (-14,0,14):block('bronze',s*41,24,j,2,10,2)
   with at(s*32,37,-10):crown(27,6)
  lathe('gold',0,38,0,[(0,19),(5,19),(13,16),(18,11),(21,4)],n=20)
  drum('keel',58,4,6);drum('gold',62,16,3,.3)
def engines(z,h,r,num):
 for i in range(num):
  for s in S:
   x=(i-(num-1)/2)*r*2.25;y=h+s*r*1.11
   lathe('iron',x,y,z,[(0,r),(6,r),(14,r*.8),(36,r*.83),(43,r),(61,r)],True,16)
   for j in (0,32):tube('bronze',x,y,z+j,r*(1.04 if not j else .92),4,n=16)
   tube('ink',x,y,z-1,r*.87,2,n=16);tube('coals',x,y,z-2,r*.7,2,n=16);tube('lamp',x,y,z-3,r*.44,2,n=16)
def barrel(x,y,z,r,d,l=False):
 tube('ink',x,y,z,r*1.2,d*.63,r,10);tube('plate',x,y,z+.55*d,r,.43*d,n=10);tube('gold',x,y,z+.8*d,r*1.12,.2*d,n=10);tube('glass' if l else 'ink',x,y,z+d-.15,r*.7,.45,n=10)
def turret(z,y,n,l=False,f=1):
 with at(0,y,z,scale=f):
  drum('iron',-y+18, y-15,21,17,12);drum('gold',2,4,18,n=12);block('keel',0,13,0,36,17,29,4);block('ivory',0,21,-1,34,5,26,2);block('bronze',0,24,-3,14,2,9)
  for i in range(n):barrel((i-(n-1)/2)*10,14,12,4.6 if l else 3.4,36 if l else 24,l)
def belt(a,b,w,c,sets,H):
 p=a
 for code in sets:
  n={2:2,4:1,5:5,6:3,7:2,9:2,10:2}[code];bayset=code in (4,10);d=(b-a)*(1 if code==4 else 2)/sum(1 if v==4 else 2 for v in sets)/n
  if code==2:n=8;d=(b-a)/8
  for i in range(n):
   z=p+d*(i+.5)
   for s in S:
    with at(s*w,0,z,s*pi/2):
     block('keel',0,0,-13,d-.6,H,32,3);block(c,0,0,4,d-2,H-3,9,2)
     block('bronze',0,H*.48,1,d-1,5,22);block('ivory',0,H*.47+3,1,d*.8,3,17)
     block('plate',0,-H*.49,2,d-1,5,20)
     if bayset:
      block('iron',0,0,9,d-6,H*.76,6);block('ink',0,0,12,d-11,H*.59,3)
      block('glass',0,H*.235,14,d-15,2,1);block('gold',0,H*.34,13,d-6,3,5)
      pad('iron',Polygon([(-d*.47,7),(d*.47,7),(d*.43,22),(d*.31,31),(-d*.31,31),(-d*.43,22)]),-H*.36,-H*.28)
      for u in S:block('lamp',u*d*.295,-H*.28,22,2,1,13)
     else:
      r=min(d*.405,H*.41,19);tube('gold',0,0,7,r,5,r*.86,8);tube('ink',0,0,11,r*.74,2,n=8)
      if code==9:barrel(0,0,12,7,25,True)
      elif code==2:barrel(0,0,12,5,12)
      else:
       for u in S:barrel(u*r*.32,0,12,r*.228,14 if code==7 else 11)
  p+=n*d
# A hanging keel and its swept, stepped finials

def fin(z,w,y,d,c):
 with at(0,y,z):
  pts=[(-w/2,7),(w/2,7),(.28*w,-d*.47),(.31*w,-d),(-w*.03,-d),(-w*.29,-d*.51)]
  side('iron',0,pts,46,2)
  for s in S:
   side(c,s*23,Polygon(pts).buffer(-4,join_style=2),4);line('gold',s*26,pts[1:5],2)
   line('bronze',s*26,[(-w*.26,0),(w*.14,-d*.86)],2)
  block('keel',0,-d,w*.14,52,7,.39*w,2)
  with at(0,-d,w*.14,flip=True):crown(15,6)
def beak(pts,w,c):
 # narrowed stem in plan; cheek panels bounded by stepped inlays
 side(c,0,pts,w*1.35,3)
 for s in S:
  x=s*w*.68;poly=Polygon(pts)
  side('bronze',x,poly.buffer(-2,join_style=2),5);side('ivory',x+s*3,poly.buffer(-6,join_style=2),4)
  line('gold',x+s*5,pts+[pts[0]],2.5)
  for z in range(int(min(a for a,h in pts))+19,int(max(a for a,h in pts))-12,26):
   r=poly.buffer(-7).intersection(LineString([(z+12,-100),(z-12,100)]))
   if r.length>10:line(c,x+s*6,list(r.coords),2.4)
def universe():
 # Plate 3: eight double-height reliquaries, great sloping hood, angel of safe passage
 hull('keel',[(-265,58,-56,46),(-236,82,-62,61),(133,82,-62,61),(202,59,-60,38),(280,12,-61,-40)])
 engines(-297,0,18,3);block('iron',0,48,-52,152,24,414,6)
 for s in S:
  for y in (-39,40):block('bronze',s*78,y,-56,23,6,358)
  for i in range(8):
   z=-210+44*i
   with at(s*81,0,z,s*pi/2):
    block('ink',0,0,0,43,83,17)
    for y in (-19,19):
     block('plate',0,y,7,37,36,17,4);block('ivory',0,y,15,31,31,10,3)
     block('gold',0,y+15,18,29,2,5)
    block('iron',0,0,13,40,8,17);block('bronze',0,0,22,28,2,2)
    for u in S:block('keel',u*20,0,10,5,92,21,2)
    for u in S:beam('bronze',(u*19,40,18),(0,51,18),2)
   block('jade',s*49,61,z,43,9,40,3);block('gold',s*49,66,z,30,2,5)
  for i in range(5):
   with at(s*73,-48,-193+68*i,s*pi/2):
    block('iron',0,0,3,45,20,28,4)
    for u in S:barrel(u*6,0,15,4,13)
 for z in (-185,-117):fin(z,79,-56,24,'jade')
 beak([(125,-65),(125,40),(167,55),(202,55),(249,13),(280,-29),(298,-65)],94,'jade')
 for s in S:
  line('gold',s*71,[(129,2),(256,2)],4);line('keel',s*72,[(141,-62),(179,51)],3)
  for z in (-216,-106,-76,34,118):
   with at(s*38,60,z):crown(29 if z<0 else 21,6)
 block('gold',0,-64,208,145,6,183);palace(5,66,'jade',.69)
 for z,y in ((79,68),(175,59)):
  turret(z,y,3,False,.8);turret(z-34,y+16,2,False,.8)
 with at(0,60,-163):
  drum('bronze',-3,11,33,28,10);drum('jade',8,20,28,20,10);drum('gold',27,5,24)
  drum('plate',30,39,13,6,10);drum('gold',68,9,7,4)
  for s in S:
   beam('gold',(0,60,0),(s*24,78,6),3)
   for i in range(4):
    taper('ivory' if i%2 else 'gold',(s*(4+i*3),46,-4),(s*(27+i*6),94-i*9,-14),6,.4,7)
def war(k):
 a,b,w,z,y,c,sets=plans[k];H=dict(brig=39,grandbay=66,galleon=44,grand=52,line=40,gcarrier=52)[k]
 hull('iron',[(-267,w*.73,-35,30),(-216,w+4,-47,45),(a,w,-39,39),(b,w-4,-34,32),(234,33,-32,15),(271,11,-29,-14)])
 for s in S:
  block(c,s*w*.47,32,(a+b)/2,w*.71,12,b-a,3);block('gold',s*w*.74,38,(a+b)/2,4,3,b-a)
  for q in range(a+12,b-7,32):block('plate',s*w*.48,39,q,w*.32,4,14)
  block('bronze',s*w*.53,-31,(a+b)/2,9,11,b-a)
 belt(a,b,w,c,sets,H)
 block('keel',0,40,(z-221)/2,w*1.56,21,abs(z+221)+68,4);block(c,0,51,(z-221)/2,w*1.35,6,abs(z+221)+59,2)
 if k=='brig':
  engines(-297,0,18,2);fin(-102,183,-32,42,c)
  hull(c,[(153,51,-35,35),(210,47,-34,26),(259,26,-31,7),(293,5,-26,-17)])
  for u in (-1,0,1):barrel(u*15,-8,245,6,55,True)
  with at(0,47,-250):crown(87,10)
  with at(0,34,17):crown(38,10)
 elif k=='grandbay':
  engines(-297,0,20,3);fin(-83,204,-36,36,c)
  hull(c,[(121,66,-45,52),(174,60,-44,43),(234,48,-42,25),(277,28,-40,-6),(300,6,-37,-31)])
  for s in S:
   beam('gold',(s*63,28,135),(s*47,2,230),3);beam('gold',(s*47,2,230),(s*8,-29,296),3)
  turret(188,44,3);turret(146,64,3)
  for u in S:
   with at(u*21,49,-214):crown(77,7)
 elif k=='galleon':
  engines(-297,0,14,2);fin(-182,165,-36,75,c)
  hull(c,[(-285,35,-21,27),(-212,74,-43,50),(-133,71,-42,46),(-80,50,-33,34)])
  for s in S:
   for t in range(-209,-87,24):line('gold',s*72,[(t,-21),(t+6,14)],2)
  beak([(143,-42),(143,51),(239,51),(250,10),(267,-19),(300,-42)],76,c);block('iron',0,-3,263,34,41,40,4);fish(285,-3,2,5)
  turret(81,58,1,True);turret(-32,75,1,True)
  with at(0,36,13):crown(30,7)
 elif k=='grand':
  engines(-297,0,16,3);fin(-76,139,-34,35,c);fin(101,152,-32,46,c)
  hull(c,[(181,61,-35,38),(219,48,-35,28),(259,23,-34,3),(289,6,-31,-25)])
  block('keel',0,-50,181,40,26,116,5);tube('bronze',0,-50,224,10,76,2)
  turret(204,37,3);turret(161,55,3)
 elif k=='line':
  engines(-297,0,17,3);fin(-174,114,-36,73,c)
  beak([(153,32),(186,32),(244,-36),(189,-36),(158,-14)],68,c)
  tube('bronze',0,-39,188,7,112,1);block('gold',0,-36,211,77,6,61)
  for s in S:
   block(c,s*36,58,-159,33,26,95,4)
   for i in range(5):block('ivory',s*53,58,-197+i*18,6,31,6)
  turret(173,37,3);turret(134,55,3);turret(54,63,1,True);turret(-29,81,1,True)
 else:
  engines(-297,0,16,3);fin(-155,126,-39,62,c)
  beak([(204,43),(268,43),(270,6),(280,-21),(300,-41),(219,-41),(204,-25)],67,c);block('iron',0,-6,277,33,40,30,4);fish(294,-6,2,5)
  block('iron',0,56,-123,84,21,125,5)
  turret(113,50,1,True);turret(18,67,1,True)
 palace(z,y,c,.72 if k in ('brig','grand','line') else .84)
 # Defensive mounts above engine rooms; secondary pickets on the raised forecastle.
 for s in S:
  with at(s*34,51,-229,turn=s*.86,scale=1.65):gun()
 if k in ('gcarrier','grandbay','grand','line'):
  with at(0,51,-245,turn=pi,scale=1.65):gun()
 if k in ('grand','line'):
  with at(0,42,-46,scale=1.6):gun()
def ship(k):
 P.clear()
 if k=='rtconveyor':universe()
 else:war(k[2:])
 sc=tr.Scene()
 for c,parts in P.items():
  if not parts:continue
  obj=tr.util.concatenate(parts);obj.unmerge_vertices();obj.visual=tr.visual.TextureVisuals(material=M[c]);sc.add_geometry(obj,geom_name=c)
 sc.apply_translation(-sc.bounds.mean(axis=0));sc=sc.scaled(lengths[k]/sc.extents[2]);path='/workspace/writ'+k+'.glb';sc.export(path)
 return k,sc.extents.round(7).tolist(),path
