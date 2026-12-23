# Grey Knights and the two Inquisition yards. Plate dimensions in side-elevation units.
from darkFoundry import *
import redEscort as esc
from copy import deepcopy
for c,v in dict(silver='B3C1CD',pearl='E7E5D9',grey='66758A',dark='323E50',night='191C29',scarlet='AD2432',ink='0D131F',gold='DDA654',forge='77272A').items():
 M[c]=tr.visual.material.PBRMaterial(name=c,baseColorFactor=[*bytes.fromhex(v),255],metallicFactor=.44,roughnessFactor=.38)

def seal(x,y,z,r):
 for s in [-1,1]:
  with at(x*s,y,z,s*pi/2,scale=r/20):
   tube('dark',0,0,-5,20,6);tube('gold',0,0,1,18.5,1.6);tube('scarlet',0,0,2.4,16,1.1);tube('night',0,0,3.35,14.8,.9)
   for h,w in [(0,5),(-10.5,13),(10.5,13)]:block('gold',0,h,4.4,w,21 if h==0 else 2.7,1.8)
   for h in [-4,0,4]:block('gold',0,h,4.9,10,1.3,1)
   tube('pearl',0,2,5.1,4.8,1.3,n=12);block('pearl',0,-2,5.8,5,5,1.3)
   for a in [-1,1]:tube('ink',a*1.9,2,6.3,1.37,.45,n=10)

def escShip(k):
 esc.cog=seal
 # Re-use the same underlying escort patterns; only take the actual meshes, before export.
 import inspect
 code=inspect.getsource(esc.base).split(' sc=tr.Scene()')[0];env=vars(esc).copy();exec(code,env);env['base']('forge'+k[2:].capitalize())
 for a,b in [('wine','grey'),('bone','pearl'),('enamel','silver'),('steel','dark')]:P[b].extend(P.pop(a,[]))
 if k!='gkhunter':
  for x in [-12,12]:
   with at(x,26,-89):crown(22 if k=='gknova' else 32,4.2)
  for z in [-118,-93]:taper('gold',[0,28,z],[0,62,z],1.3,.18)
  for s in (-1,1):
   side('grey',s*18,[(-129,15),(-122,-22),(-109,-49),(-91,-49),(-89,21)],6)
   block('silver',s*20,-26,-102,5,34,13,1.6)
 else:
  for z,y in [(-113,60),(-85,89),(-53,74)]:taper('gold',[0,y,z],[0,y+22,z],1,.15)
  for s in [-1,1]:block('pearl',s*22,1,-101,4,37,19,1.8)

def escutcheon(x,y,z,r):
 for s in (-1,1):
  with at(s*x,y,z,scale=r/20):
   for t,c,d in [(1.12,'gold',1),(1.02,'night',2),(1,'pearl',3)]:
    side(c,s*d,[(a*t,b*t) for a,b in [(-20,20),(20,20),(20,-8),(15,-15),(0,-22),(-15,-15),(-20,-8)]],2)
   side('scarlet',4*s,[(0,20),(20,20),(20,0),(0,0)],1,.25)
   side('scarlet',4*s,[(-20,0),(0,0),(0,-22),(-15,-15),(-20,-8)],1,.25)

def belfry(z,y,h,r,cap='gold'):
 with at(0,y,z):
  block('grey',0,.215*h,0,r*1.92,h*.45,2*r,2);drum('dark',h*.37,.33*h,r*1.12,r*.9,8)
  for j in range(2):
   p=h*(.47+j*.145);drum('gold',p,.036*h,r*1.13,n=8);drum('lamp',p+.036*h,.044*h,1.04*r,n=8)
  drum('silver',h*.69,h*.1,r*1.09,n=8);drum(cap,h*.79,.21*h,r*.78,.28,8)

def organ(z,y,lance=False,n=2):
 with at(y=y,z=z):
  drum('ink',-5,8,14,n=16);drum('gold',2,3,14,n=16);block('dark',0,11,0,29,15,24,3);block('silver',0,17,-2,27,6,19,2);block('scarlet',0,20,-2,5,2,18)
  for i in range(n):
   x=(i-(n-1)/2)*9
   lathe('dark',x,11,11,[(0,4.5),(5,4.5),(9,3.1),(22 if lance else 15,3.1)],True,16)
   tube('gold',x,11,17,4,3,n=16);tube('silver',x,11,30 if lance else 23,4,4,n=16);tube('glass' if lance else 'ink',x,11,33.9 if lance else 26.9,2.9,.4,n=16)

def battery(a,b,n,w,c):
 d=(b-a)/n
 for s in [-1,1]:
  block('ink',s*(w-9),0,(a+b)/2,17,40,b-a,3)
  block('gold',s*w,-21,(a+b)/2,6,3,b-a)
  for i in range(n):
   z=a+d*(i+.5)
   with at(s*(w-2),0,z,s*pi/2):
    block(c,0,1,0,d-2,37,11,2.3);block('grey',0,13,3,d-4,17,8,1.5)
    block('dark',0,-5,6,d*.71,18,4,1.2);block('silver',0,-5,8,17,15,4,2);tube('night',0,-5,9,6,4,n=16);tube('gold',0,-5,12,5.5,2,n=16);tube('ink',0,-5,13.9,4,.5,n=16)
    block('silver',0,19,1,5,10,10);block('gold',0,-19,5,6,6,6)

def prow(k,fish,big,inq):
 # Launch openings above the bombardment barrels; torpedo fit replaces cutter deck entirely.
 if fish:
  hull('night',[(145,33,-20,22),(197,34,-26,25),(239,33,-39,5),(252,29,-40,-7)])
  for s in [-1,1]:
   side('scarlet',s*31,[(151,20),(200,25),(234,6),(246,-27),(212,-29),(173,-19)],6)
   line('gold',s*35,[(154,20),(202,23),(233,5),(245,-25)],2)
  block('dark',0,-25,249,61,34,14,3)
  for x in [-18,0,18]:
   for y in [-32,-17]:
    tube('gold',x,y,255,7,3);tube('ink',x,y,257.8,5.8,.6)
  return
 col='scarlet' if inq else 'silver'
 hull('dark',[(145,32,-20,21),(187,39,-28,24),(225,33,-20,15),(258,28,-11,8)])
 cheek=[(150,24),(210,24),(228,13),(258,8),(258,-5),(219,-9),(203,-22),(157,-21),(151,-14)]
 for s in [-1,1]:
  side(col,s*33,cheek,12,2);line('gold',s*39,cheek[:4],1.9);line('grey',s*39,cheek[4:],1.5)
  if not inq:
   block('dark',s*40,2,187,5,17,33,1.4);block('gold',s*42,2,187,4,3,54)
   for d in [-1,1]:block('pearl',s*44,2,187+d*7,3,14,12,1)
   block('gold',s*45,2,187,3,21,2)
 if inq:seal(41,0,188,18)
 for x in ([-13,13] if big or inq else [0]):bay(x,0,257,24 if big or inq else 41,15)
 block('grey',0,-15,225,44,12,58,3)
 if not inq:
  for x in ([-12,0,12] if big else [-6,6]):
   tube('dark',x,-16,244,5.4,31,4);tube('gold',x,-16,268,5,3);tube('grey',x,-16,271,4.5,12);tube('ink',x,-16,282.8,3,.5)
 else:block('gold',0,-15,256,8,4,49)

def castle(k):
 big=k=='gkbarge';inq=k.startswith('inq');fish=k in ['inqOne413','inqBoth413'];bomb=k in ['inqBoth413','inqTwo413'] or not inq
 c='night' if inq else 'silver';a=-18 if big else -73 if inq else -47
 block('dark',0,-1,-36,59,37,408,6);block('grey',0,12,-24,65,15,367,3);block('gold',0,-16,-22,62,4,364)
 block('dark',0,1,-192,83,58,155,6);block(c,0,24,-185,85,23,127,3)
 block('grey',0,-24,-224,73,36,88,3)
 for x in [-19,19]:
  for y in [-20,19]:
   lathe('dark',x,y,-295,[(0,18),(9,18),(14,15),(38,18),(59,18)],True,24)
   for z,r,d,m in [(-296,18,4,'gold'),(-298,15,3,'plasma'),(-299,10,2,'lamp'),(-277,17,5,'silver')]:tube(m,x,y,z,r,d)
 for s in [-1,1]:
  side('grey',s*35,[(-288,34),(-191,33),(-180,-9),(-221,-49),(-261,-49),(-288,-18)],16,2)
  for y in [-29,-13,3,19]:block('dark',s*43,y,-258,5,10,52 if y>-29 else 30,1)
  block('silver',s*45,0,-257,7,73,7)
  for z in [-237,-216,-195,-174,-153,-132,-111,-90]:
   block('lamp',s*34,13,z,5,4,13);block('grey',s*34,-4,z,4,18,8)
  for y in [-10,-5,0]:tube('gold' if y==-10 else 'grey',s*34,y,-159,2,163)
  if not inq:
   outline=[(-252,11),(-228,13),(-198,24),(-151,24),(-125,13),(-121,-2),(-146,-19),(-219,-19),(-252,-6)]
   side('pearl',s*46,outline,8,2);line('gold',s*50,outline[:5],1.5)
   for j in range(3):line('gold',s*51,[(-241+6*j,3-3*j),(-225,-2-3*j),(-213,5-3*j)],1.7)
  else:
   side('scarlet',s*44,[(-236,31),(-171,31),(-171,-28),(-200,-48),(-236,-21)],10)
   block('pearl',s*50,-1,-201,4,56,6)
 if inq:seal(53,0,-201,23)
 else:escutcheon(52,2,-173,16)
 # Looming chapel over a lower stern battlement. No structure intrudes on the forward arc.
 block('dark',0,34,-165,74,27,122,4);block('gold',0,45,-165,76,4,124);block(c,0,52,-154,65,12,88,2)
 for s in [-1,1]:
  for i in range(9):block('lamp',s*37,37,-213+i*12,2.5,6,5)
  for j in range(3):
   with at(x=25*s):belfry(-207+31*j,44,24+j*8,7,'scarlet')
 for z,h,r in ([(-228,34,8),(-195,45,10),(-167,35,9),(-138,64,13),(-111,40,10)] if big else [(-210,36,12),(-173,48,10),(-146,28,9),(-118,78 if not inq else 65,15)]):belfry(z,49 if z<-200 else 56,h,r,'scarlet' if inq else 'dark')
 if not big and not inq:
  with at(0,72,-118):
   for i in range(4):drum('silver',i*10,5,21-2*i,n=8)
 side('dark',0,[(-198 if inq else -148,-12),(-97,-12),(-113,-56),(-143,-56)],46,2)
 if inq or big:
  z=-167 if inq else -109
  block('grey',0,-38,z,46,40,37,3);block('gold',0,-54,z,47,6,38)
  for x in [-14,0,14]:taper('grey',[x,-55,z],[x,-84 if not x else -72,z],6,2)
 battery(a,145,5 if big or inq else 4,40,c);prow(k,fish,big,inq)
 if not big:block('grey',0,24,a+18,33,17,33,3)
 organ(a+18,43 if big else 32,not bomb,3 if bomb else 2)
 if big:block('grey',0,29,0,33,25,34,3);block('grey',0,21,79,31,10,32,3);organ(79,26,False,2)
 if inq and fish:
  # The second, naval example has a stepped ventral tail and a compact engine cowl.
  for s in [-1,1]:
   side('night',s*15,[(-215,-28),(-166,-19),(-170,-82),(-189,-82)],10)
   block('silver',s*39,-3,-271,11,64,33,4)
  block('gold',0,-77,-174,44,5,32)

knights='gknova gkgladius gkhunter gkstrike gkbarge inqcruiser inqOne413 inqTwo413 inqBoth413'.split()
mechs='mlunar mlunarNova244 mendeavour mendeavourStep251'.split()
traders='rtbrig rtgalleon rtgcarrier rtgrandbay rtgrand rtline rtconveyor'.split()
def make(k):
 if k in traders:
  import warrantPlates
  return warrantPlates.ship(k)
 P.clear();sc=tr.Scene()
 if k in mechs:
  from censer import rebuild
  rebuild(sc,k)
 else:
  if k in knights[:3]:escShip(k)
  else:castle(k)
 for c,v in P.items():
  if not v:continue
  m=tr.util.concatenate(v);m.visual=tr.visual.TextureVisuals(material=M[c]);sc.add_geometry(m,geom_name=c)
 sc.apply_translation(-sc.bounds.mean(0))
 if k in knights:sc.apply_scale([.44,.44,.44,.78,1.12,.82,.82,.82,.82][knights.index(k)]/sc.extents[2])
 path='/workspace/writ'+k+'.glb';sc.export(path);return k,sc.extents.round(7).tolist(),path
if __name__=='__main__':
 from blackChoir import install,cf
 with cf.ProcessPoolExecutor(5) as pool:entries=list(pool.map(make,knights+mechs+traders))
 install(entries)
