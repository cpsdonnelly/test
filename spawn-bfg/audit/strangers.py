# XR Imperium pp122-124 elevations; 05_rogue-traders Special & Allied Ships.
# Coordinates measured left to right from the stern. Planforms & colours inferred.
from darkFoundry import *

def engine(x,y,z,r,light='glass'):
 lathe('iron',x,y,z,[(0,r),(r*.27,r),(r*.61,r*.79),(1.75*r,.9*r),(2*r,1.12*r)],True,14)
 tube('gold',x,y,z-.6,r*1.05,1.6,n=14);tube('ink',x,y,z-1,r*.85,.8,n=14);tube(light,x,y,z-1.2,r*.62,.4,n=14)

def matrix(z,y,h):
 # A tall, bifurcated rangefinder with a suspended crystal
 with at(0,y,z,scale=h/50):
  drum('iron',-4,13,8,5,8);drum('gold',7,3,6,n=8);drum('jade',9,11,5,8,8)
  for s in [-1,1]:
   side('rib',s*6,[(1,16),(-6,19),(-9,36),(-4,49),(2,49),(6,38),(6,24)],4)
   side('jade',s*8,[(0,22),(-4,24),(-6,37),(-2,47),(3,36)],1.8,.4)
  lathe('glass',0,18,z*0,[(0,1),(10,5),(17,5),(30,.35)],False,7)
  tube('gold',0,31,-3,5,8,n=10);tube('glass',0,31,4,3.5,2,n=10)

def emitter(z,y,light='glass'):
 with at(y=y,z=z):
  drum('keel',-2,5,7,6,10);drum('gold',2,1,6,n=10);drum('iron',3,5,5,3,8)
  tube('keel',0,6,1,2.5,8,1.7,10);tube(light,0,6,8,1.5,2,n=8)

def fraal():
 # heavy layered fantail over a hanging drive raft; hooked down neck
 hull('keel',[(22,37,-36,13),(48,49,-43,26),(114,49,-35,24),(151,31,-12,22),(189,21,-11,14),(237,21,-10,9),(319,29,-8,14),(342,25,-10,14),(390,15,-26,-1),(397,12,-27,-10)])
 hull('jade',[(19,28,9,27),(46,41,8,36),(113,35,12,35),(175,19,12,20)])
 hull('iron',[(21,32,-39,-6),(71,43,-45,-10),(117,30,-36,-4),(135,17,-13,3)])
 engine(0,-18,2,15);engine(0,23,14,9)
 matrix(41,35,52)
 for s in [-1,1]:
  engine(s*28,-14,6,12);engine(s*19,18,17,9)
  for j in range(3):
   x=s*(36+j*6);t=30+12*j;y=24-13*j
   side('jade',x,[(t,y+7),(112,y+5),(145,y-3),(137,y-7),(t-5,y-4)],26,2)
   line('rib',x+s*13,[(t,y+4),(112,y+2),(143,y-4)],1.9)
  side('jade',s*39,[(32,-37),(35,-20),(133,-15),(115,-30),(76,-40)],14,2)
  for t in [46,66,86,106]:side('plate',s*46,[(t,-23),(t+13,-22),(t+7,-33),(t-2,-34)],4)
  # spine piping and fourteen broadside mouths, paired along the projecting blades
  beam('rib',(s*20,1,137),(s*20,1,253),4)
  for t in range(153,240,16):
   side('iron',s*20,[(t-4,8),(t+3,8),(t+5,-9),(t+1,-20),(t-3,-17)],7)
   beam('gold',(s*24,-4,t),(s*25,5,t),1.2)
  for j in range(7):
   t=245+13*j
   with at(s*26,8,t,s*pi/2):
    block('jade',0,0,0,12,18,19,2);block('gold',0,0,9,11,14,3);block('ink',0,0,11,10,11,2)
    for x in [-2.65,2.65]:
     tube('plate',x,0,11,2.55,7,2.1,9);tube('ink',x,0,17.8,1.45,.6,n=9)
    taper('plate',(0,7,1),(0,14,0),4,.7,6)
  p=Polygon([(s*14,238),(s*42,246),(s*68,256),(s*44,334),(s*21,328)])
  pad('jade',p,-15,-6,2);pad('rib',p.buffer(-4),-7,-4)
  pad('keel',Polygon([(s*34,248),(s*58,258),(s*43,310)]),-5,-2)
  side('jade',s*19,[(322,11),(346,12),(398,0),(395,-11),(338,1)],18,2)
  line('rib',s*28,[(330,10),(346,10),(395,-2)],2)
  for j in range(3):
   t=345+j*17;line('gold',s*20,[(t,0-j*5),(t+5,-12-j*5)],2)
 # raised tiered lance deck. parallel offset lanes clear the entire prow.
 for i in range(3):
  y=21+i*10;z=162-i*9
  block('iron',0,y,z-17,66-7*i,13,54,3);block('rib',0,y+6,z-17,68-7*i,3,56)
  for s in [-1,1]:
   for t in range(-36,3,11):block('jade',s*(33-i*3.5),y,z+t,5,9,9)
 for x,y,z in [(0,48,140),(-19,39,155),(19,39,155)]:
  with at(x,y,z):
   drum('gold',-3,5,10,n=10);block('jade',0,6,0,17,11,23,3)
   tube('iron',0,6,8,5,23,3.2,10);tube('gold',0,6,25,4.4,4,n=12);tube('glass',0,6,30,2.6,2,n=10)
 for z,y in [(193,13),(215,10),(352,10)]:emitter(z,y)
 # ether cannon projecting below the knuckle
 lathe('iron',0,-25,377,[(0,9),(14,13),(23,13),(34,8),(67,8),(72,6)],True,16)
 for t in [397,408,443]:tube('gold',0,-25,t,10,3,n=16)
 for s in [-1,1]:
  beam('jade',(s*8,-25,398),(s*8,-25,450),4);beam('glass',(s*11,-25,412),(s*11,-25,446),1.35)
 tube('ink',0,-25,448,6,3);tube('glass',0,-25,450,4,2)

def cable(a,b,bow):
 p=np.array(a)
 for t in np.linspace(.125,1,8):
  q=(1-t)*np.array(a)+t*np.array(b)+4*t*(1-t)*np.array(bow)
  beam('bronze',p,q,1.04,7)
  if t in [.25,.75]:beam('lamp',p,p+.22*(q-p),1.44,7)
  p=q

def caravan():
 # stagger laterally too, to keep all four hulls visible from the table camera
 hull('iron',[(141,19,-11,13),(173,23,-17,14),(205,20,-16,12),(214,10,-8,9),(257,10,-9,8),(270,18,-14,11),(281,15,-17,7),(307,7,-19,-12),(321,1,-18,-16)])
 for t in [222,232,242,252]:tube('bronze',0,0,t,13,6,n=10)
 for s in [-1,1]:
  side('ivory',s*12,[(257,6),(270,12),(279,10),(294,-8),(312,-16),(284,-18),(264,-9)],10,2)
  line('gold',s*17,[(267,9),(277,7),(291,-9),(304,-15)],1.1)
  for y in [-6,6]:
   tube('rust',s*19,y,145,6,41,n=10);engine(s*19,y,138,5,'amethyst')
   for t in [151,168,178]:tube('rib',s*19,y,t,6.5,2,n=10)
  for t in [190,202]:
   with at(s*19,0,t,s*pi/2):tube('gold',0,0,0,5,5,n=8);tube('amethyst',0,0,4,3,3,n=8)
 engine(0,0,136,10,'amethyst');block('rust',0,14,180,30,6,30)
 taper('bronze',(0,16,186),(0,33,186),5,.6);emitter(172,17,'amethyst')
 with at(0,-15,176,scale=1.5,flip=True):emitter(0,0,'amethyst')
 # low cargo dhow
 with at(-36,-23,48):
  hull('rust',[(0,12,-1,15),(14,16,-12,11),(51,13,-10,5),(80,5,-5,2),(84,1,-4,0)])
  engine(0,2,-2,7,'amethyst');block('iron',0,9,23,21,9,20);emitter(23,13,'amethyst')
  for s in [-1,1]:
   side('bronze',s*12,[(0,18),(18,8),(65,2),(66,-5),(10,-9)],6)
   line('ivory',s*15,[(1,16),(18,7),(62,1)],1.2)
   for t in [19,30,41,52]:block('keel',s*15,-1,t,4,11,9);block('amethyst',s*17,1,t,1,2,5)
 # upper dispatch ship
 with at(32,31,84):
  hull('plate',[(1,8,-6,7),(22,12,-5,10),(51,7,-5,4),(66,2,-7,-3)])
  engine(0,0,-1,7,'amethyst');emitter(20,9,'amethyst')
  for t in [12,23,34]:tube('bronze',0,1,t,11,3,n=8)
  for s in [-1,1]:taper('rust',(s*9,0,12),(s*17,-12,7),4,1)
 with at(-5,15,0):
  hull('bronze',[(4,7,-5,4),(23,9,-6,6),(44,2,-9,-4)])
  engine(0,0,0,6,'amethyst');tube('iron',0,0,20,12,5,n=8);emitter(22,10,'amethyst')
 for s in [-1,1]:
  cable((-5+s*4,9,40),(-36+s*10,-16,64),(0,-4,1))
  cable((32+s*6,27,137),(s*16,11,159),(s*4,-8,0))
  cable((-36+s*6,-23,119),(s*15,-11,162),(0,-4,0))
 cable((-5,9,41),(32,30,99),(0,-3,0));cable((-20,-17,76),(32,30,98),(-8,-4,0));cable((-33,-18,96),(23,28,124),(3,-4,0));cable((32,34,127),(0,28,186),(0,-11,0))

def cutter(k):
 pth=k=='pthCutter';nek=k=='nekCutter';fra=k=='fraCutter';fish=k=='cutterFish492'
 skin='jade' if fra else 'violet' if nek else 'rust' if pth else 'blue'
 light='amethyst' if nek else 'lamp' if pth else 'glass'
 hull('keel',[(10,17,-1,10),(41,27,-11,13),(99,24,-12,14),(155,26,-10,10),(178,22,-7,8),(201,6,-6,-1)])
 engine(0,4,5,9,light)
 for s in [-1,1]:
  engine(s*15,5,8,7,light)
  # cantilevered sword back and stepped cutaway revealing the flux cells
  p=Polygon([(0,0),(s*18,2),(s*38,44),(s*36,116),(s*23,164),(0,181)])
  pad('plate',p,6,10,1);pad(skin,p,9,16,2)
  pad('keel',Polygon([(s*5,14),(s*30,49),(s*29,100),(s*17,68)]),15,17,.4)
  beam('gold',(s*7,17,20),(s*30,17,52),1.2)
  side(skin,s*25,[(23,8),(45,-6),(81,-9),(86,7)],14,2)
  for i in range(4):
   t=86+16*i;tube('iron',s*26,-1,t,8,16,n=12);tube('rib',s*26,-1,t,8.7,4,n=12);tube(light,s*26,-1,t+5,8.2,1.8,n=12)
  side(skin,s*22,[(134,11),(158,12),(181,5),(211,-4),(162,-5),(152,5)],18,2)
  with at(s*23,9,165,s*.27):
   drum('gold',-4,7,8,n=10);block('iron',0,5,0,13,9,15,2);tube('rib',0,6,5,4,14,3,12);tube('ink',0,6,18,2.3,2,n=10)
  with at(s*23,16,114):emitter(0,0,light)
  if nek:
   with at(s*32,12,66):
    drum('silver',-4,9,14,11);drum(light,4,3,11);drum(skin,7,6,12,6);disc('gold',0,0,13,4,2)
 block('iron',0,16,153,27,8,30,2);block(light,0,21,157,24,3,23);block(skin,0,24,154,27,4,28)
 if fra:matrix(150,26,33)
 elif pth:emitter(153,26,light)
 else:taper('gold',(0,25,156),(0,33,150),3,.4)
 if fish:
  for x in [-9,9]:
   lathe('gold',x,-6,167,[(0,9),(30,9),(39,8),(39,6),(33,6)],True,18);tube('ink',x,-6,200,6.1,1,n=18)
 elif pth:
  tube('iron',0,-6,166,11,35,8);tube(light,0,-6,200,7,5,4)
  for i in range(3):
   x,y=cos(i*2*pi/3),sin(i*2*pi/3);taper('gold',(x*8,-6+y*8,180),(x*12,-6+y*12,213),5,1)
 else:
  tube('iron',0,-6,167,8,38,4);tube('gold',0,-6,193,7,6);tube(light,0,-6,204,3,7)
  if nek:
   for s in [-1,1]:taper('silver',(s*8,-6,187),(s*4,-6,226),4,.7)

def ship(k):
 P.clear();sc=tr.Scene()
 if k=='fra509':fraal();length=1.16
 elif k=='stry509':caravan();length=.74
 else:cutter(k);length=.42
 for c,v in P.items():
  if not v:continue
  m=tr.util.concatenate(v);m.visual=tr.visual.TextureVisuals(material=M[c]);sc.add_geometry(m,geom_name=c)
 sc.apply_translation(-sc.bounds.mean(0));sc.apply_scale(length/sc.extents[2]);path='/workspace/march'+k+'.glb';sc.export(path)
 return k,sc.extents.round(7).tolist(),path
