from harvest import *
from blackChoir import cf
import random
ids='ravager onslaught savage brute grunt basha killkroozer terrorship slamblasta dethdeala levi96'.split()
def wedge(c,pts,w,x=0):hull(c,[[x+s*w,y,z] for y,z in pts for s in S])
def engine(x,y,z,r):
 for c,d,q,l in [('iron',0,1.2,2.2),('plate',-.2,1.24,.36),('keel',-.4,1,.4),('coals',-.45,.78,.1),('lamp',-.49,.51,.09)]:tube(c,x,y,z+d*r,r*q,r*l,n=12)
def barrel(x,y,z,r,L):
 tube('iron',x,y,z,r,L,n=10);tube('rib',x,y,z+L-3,r*1.16,4,n=10);tube('ink',x,y,z+L+.93,r*.8,.25,n=10)
def stack(x,y,z,h):
 for c,d,r,l in [('iron',0,4,h),('bronze',h-4,5,3),('ink',h,3,.5)]:rod(c,[x,y+d,z],[x,y+d+l,z],r)
def checks(y,z,n=8):
 for i in range(n):box('ivory' if i%2 else 'ink',(i-(n-1)/2)*5,y,z,5,1.6,6)
def block(x,y,z,w,h,d,c):
 box('keel',x,y,z,w,h,d,3);box(c,x,y+h*.46,z,w+1,3,d+1)
 for s in S:
  box('iron',x+s*w*.5,y,z,3,h*.75,d*.9)
  for j in S:gem('rib',x+s*(w*.5+1.7),y,z+j*d*.32,1,1.5,1.5,8)
def rack(s,x,y,z,n,bays=False):
 with at(s*x,y,z,s*pi/2):
  for j in range(n):
   u=19*(j-(n-1)/2);box('rust' if j%2 else 'iron',u,0,0,18,16,13,2)
   if bays:bay(u,0,7,17,12)
   else:
    for d in S:barrel(u+d*4,0,5,3.1,9)
   box('gold' if j==0 else 'plate',u,7,3,18,3,11)
def escort(i):
 col='gold' if i in [0,3] else 'red'
 block(0,0,-9,40,27,110,col);engine(0,0,-80,17)
 for s in S:
  engine(s*18,-7,-67,8);box('iron',s*20,-6,-8,8,18,86)
 if i==4:
  for j in range(7):
   z=-46+14*j;box('iron',0,0,z,49,37,12,2);box('plate',0,0,z,51,39,4);box('red',0,20,z,9,4,9)
   for s in S:gem('gold',s*26,4,z,1,2,2,8)
  wedge('red',[(16,43),(9,66),(-10,74),(-16,40)],19)
  wedge('plate',[(5,59),(6,110),(-9,77),(-9,55)],6)
  for j in range(6):wedge('rib',[(5,60+j*7),(11,64+j*7),(5,68+j*7)],6)
  for s in S:barrel(12*s,8,52,3,14)
  return
 block(0,17,-24,25,14,32,'iron');checks(25,-18,5);stack(-6,22,-31,13)
 wedge(col,[(14,20),(16,39),(6,61),(-13,67),(-17,31)],21)
 for s in S:
  wedge('iron',[(14,22),(6,51),(-9,52),(-14,33)],2,s*21)
  rod('rib',[s*23,12,26],[s*23,-11,38],1.6)
  if i==1:rack(s,23,3,-3,3)
  if i==2:engine(s*16,12,-77,8)
 if i==3:
  wedge('iron',[(11,49),(0,103),(-12,50)],15);wedge('rib',[(4,55),(0,103),(-4,55)],17)
  for s in S:barrel(s*10,12,32,3,24)
 elif i==0:
  for x in [-12,0,12]:
   for y in [-6,5]:barrel(x,y,49,4.8,18)
  with at(y=14,z=16,scale=1.7):gun()
 else:
  for s in S:barrel(s*9,0,43,7 if i==2 else 5,36 if i==2 else 25)
def krooz(i):
 lite=i==5;bb=i>=8;death=i==9;paint='gold' if lite else 'red'
 block(0,0,-14,68,49,179,'iron');block(0,24,-7,56,18,105,paint)
 for s in S:
  engine(18*s,1,-129,16);box('iron',s*31,0,-104,10,57,48,4)
  for y in [-17,0,17]:box('plate',s*37,y,-107,5,12,41)
  rod('bronze',[s*34,13,-94],[s*34,13,-38],5)
  rack(s,36,7,-5,4 if lite else 6)
  if not lite:rack(s,36,-12,-12,5 if bb else 4,i==7)
  if bb:
   rack(s,29,28,-12,4,True);rack(s,28,-31,-43 if death else -14,3)
   for j in range(3):box('red',s*44,0,-64+j*51,6,46,6)
  for j in range(3):stack(s*16,29,-35+j*16,15+(j*9+s*3+i)%17)
  for j in range(4):box('iron',s*13,-26,-42+j*15,15,15+(j%3)*6,12)
 block(0,38,-13,24,21,42,'iron');box('lamp',0,42,9,16,3,1);checks(50,-5,5)
 for x in [-8,7]:rod('plate',[x,46,-23],[x,67+x,-23],1.3,.35)
 if death:engine(0,-25,-130,11)
 # faceted skull with separate lower biting plate
 top=[(-1,54),(27,64),(39,84),(26,112),(6,122),(3,97)]
 jaw=[(-4,56),(-13,89),(-15,135 if not lite else 153),(-32,115),(-34,76)]
 wedge(paint,top,33);wedge('iron',jaw,30)
 for s in S:
  wedge('keel',[(22,75),(29,85),(16,111),(10,86)],2,s*33)
  wedge('lamp',[(21,82),(17,103),(15,88)],2,s*34)
  for a,b in [((31,78),(-26,76)),((34,81),(21,113)),((-29,78),(-22,122)),((1,56),(31,78))]:rod('plate',[s*35,*a],[s*35,*b],2.6)
  for z in [78,99,112]:gem('gold',s*33,-22,z,2,2,2,8)
  barrel(s*10,14,94,5,33)
 for j in range(7):
  x=(j-3)*8;wedge('ivory',[(-16,111),(-6+j%2*3,114),(-16,122)],3,x)
  if not lite:wedge('ivory',[(8,106),(0,110),(8,116)],3,x)
 if i==8:
  tube('keel',0,-17,109,14,31);tube('plate',0,-17,140,8,18,3)
  for j in range(4):tube('glass',0,-17,116+j*6,15,2)
  gem('glass',0,-17,158,4,4,4)
 elif death:barrel(0,-16,103,13,45)
 elif lite:
  for j in range(3):barrel(0,-8+j*6,85,3,54-8*j)
 else:
  for x in [-9,9]:barrel(x,-5,84,5,21)
def hulk():
 rng=random.Random(71)
 for j in range(28):
  z=rng.uniform(-117,118);x=rng.uniform(-67,67);y=rng.uniform(-21,21);r=55-abs(z)*.18
  hull(['iron','keel','onyx'][j%3],np.array([x,y,z])+np.array([[rng.uniform(-r,r),rng.uniform(-r,r),rng.uniform(-r,r)] for q in range(16)]))
 for j in range(12):
  with at(rng.uniform(-57,57),rng.uniform(20,48),rng.uniform(-95,95),rng.uniform(-.6,.6),rng.uniform(.65,1.1)):
   block(0,0,0,45,44,56,'rust' if j%3 else 'gold');stack(0,18,0,rng.randint(15,54));engine(0,0,-46,14)
 for s in S:
  for j in range(3):
   z=(j-1)*62;block(s*65,0,z,58,55,65,'iron');rack(s,94,10,z,3);rack(s,94,-10,z,3,True)
   with at(s*98,0,z,s*pi/2):
    for x in S:barrel(x*6,-25,0,5,14)
  for x in [12,36,60]:engine(x*s,0,-154,11)
 with at(z=74,scale=.8):krooz(6)
 for x in [-28,28]:
  with at(x,69,0,scale=3):gun()
def make(i):
 P.clear();k=ids[i]
 if i<5:escort(i)
 elif i<10:krooz(i)
 else:hulk()
 sc=tr.Scene()
 for c,v in P.items():
  m=tr.util.concatenate(v);m.visual=tr.visual.TextureVisuals(material=M[c]);sc.add_geometry(m,geom_name=c)
 sc.apply_translation(-sc.bounds.mean(0));sc.apply_scale(lengths[i]/sc.extents[2]);path='/workspace/'+k+'.glb';sc.export(path);return k,sc.extents.round(7).tolist(),path
lengths=[float(re.search(r'\b'+k+r':\s*\[([.\d, ]+)\]',Path('game.js').read_text())[1].split(',')[2]) for k in ids]
if __name__=='__main__':
 with cf.ProcessPoolExecutor(4) as pool:install(list(pool.map(make,range(11))))
