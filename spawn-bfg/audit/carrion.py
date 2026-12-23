# Chaos Space Hulk, creator plate 1000026995. Oblique fragments engulfed by a cratered core.
from scytheLine import *

def stone(rng,x,y,z,w,h,d,pits=()):
 # Ellipsoid with angular low-frequency fracture and local impact rims. Per-face shadow in deep cuts.
 m=tr.creation.icosphere(subdivisions=4 if pits else 2);v=m.vertices.copy();v0=v.copy();light=np.zeros(len(v))
 r=1+rng.normal(0,.026 if pits else .065,len(v))+np.sin(v@np.array([4,3,6]))*.052+np.cos(v@np.array([-8,5,4]))*.045
 for axis,scale in pits:
  delta=np.linalg.norm(v0-np.array(axis)/np.linalg.norm(axis),axis=1)/scale
  r+=scale*(.23*np.exp(-((delta-1)/.17)**2)-.81*np.maximum(1-delta**2,0)**.58);light=np.maximum(light,np.clip((1.03-delta)*2.5,0,1))
 v*=r[:,None];m.vertices=v*[w,h,d]+[x,y,z];a=light[m.faces].mean(axis=1);level=np.select([a>.8,a>.21], [0,1],default=2+(r[m.faces].mean(axis=1)>1.038))
 for i,c in enumerate(['black','rock','onyx','wash']):
  if np.any(level==i):put(c,m.submesh([level==i],append=True,repair=False))

def hulk():
 rng=np.random.default_rng(1212)
 # broad crust in the middle, high after end, broken low nose
 stone(rng,0,0,-80,92,82,124,[((0,1,-.25),.38),((-.64,.92,.44),.22)])
 stone(rng,0,-23,61,66,54,106,[((0,1,0),.41),((1,0,-.22),.47),((-1,-.32,.15),.34)])
 stone(rng,0,-34,-196,73,57,75,[((1,-.32,0),.49),((-1,-.12,0),.48)])
 stone(rng,-7,-14,144,54,45,59,[((0,1,.45),.51),((1,-.3,.15),.42)])
 for s in [-1,1]:
  stone(rng,61*s,13,-129,53,84,54,[((s,.38,-.26),.39),((s,.17,.28),.22),((s,-.28,-.26),.24),((s,-.74,.16),.31),((s,.87,.38),.21)])
  for i in range(13):
   z=rng.uniform(-218,152);x=s*(45 if z>40 else 57);y=rng.uniform(-43,27);stone(rng,x,y,z,*rng.uniform(11,26,3))
 # ragged aft engines and counter-facing battery
 with at(-8,-20,-213,turn=-.19):
  hull('claret',[(-55,37,-53,25),(0,64,-51,32),(58,43,-30,37)])
  drives(-69,-25,14,3);buttresses(-43,30,56,-25,24,4)
  with at(0,29,-38,pi):
   block('wash',0,-7,0,88,35,45,6);block('claret',0,-9,22,79,20,3);block('brass',0,-1,24,81,2,3)
   for u in range(-34,35,8):block('steel',u,-10,24,4,12,3)
   for i in [-1,0,1]:dorsal(0,10,3,.85) if i==0 else muzzle(i*27,13,3,35,6)
 # Somber cathedral wreck, twin sloping flag poles. Four rotating lances above highest ridge.
 with at(0,45,-61,turn=-.15):
  hull('shadow',[(-84,16,-16,24),(-26,46,-11,39),(28,49,-34,34),(69,32,-34,-3)])

  for x in [-14,14]:
   a=(x,24,-28);b=(x,103,-69);taper('brass',a,b,4,1);taper('steel',a,(x,63,-48),7,4)
   for i in range(2):beam('silver',(x,86+i*15,-61-i*8),(x,83+i*15,-89-i*8),1.3)
  tower(-8,36,43,32,True)
  for x in [-22,22]:
   for j in range(2):
    z=20+33*j;h=112-22*j
    block('steel',x,h/2,z,28,h,28,4);block('claret',x,h-15,z,32,10,30);block('brass',x,h-10,z,32,2,31)
    block('shadow',x,h-37,z,30,33,30,3)
    for u in [-9,0,9]:
     block('brass',x+np.sign(x)*15,h-37,z+u,3,35,2);block('brass',x+u,h-37,z+15,2,35,3)
    for t in [23,51]:block('claret',x,h-t,z,32,5,32,2)
    block('eye',x,h-16,z+15,18,2,2)
    with at(x=x):dorsal(z,h,1,.91)
 # Truncated ships emerge from the rock in different attitudes
 for s in [-1,1]:
  with at(x=65*s,y=5,z=-53,turn=s*.3):
   block('steel',0,8,0,42,93,36,5);block('claret',0,25,0,45,18,39,3);tower(0,51,36,37);barb(-10,67,41,5)
   with at(x=s*14,y=23,turn=s*pi/2):dorsal(4,5,3,1.05)
  with at(x=s*79,y=-28,z=-40,turn=s*.21):
   block('wash',0,0,0,41,36,65,4)
   with at(turn=s*pi/2):
    block('steel',0,0,16,49,30,28,5)
    for y in [-6,6]:shutter(36,y,4,5.1)
  # flight hangars flanking the torn waist
  with at(x=0,y=-32,z=18,turn=.28 if s<0 else -.11):
   block('steel',s*56,0,0,67,33,83,3)
   with at(x=s*91,turn=s*pi/2):
    block('brass',0,10,0,90,4,21);block('brass',0,-11,0,90,4,21)
    for j in range(4):
     x=(j-1.5)*21;block('shadow',x,0,0,20,18,17);block('black',x,0,8,17,12,3);block('eye',x,-4,10,15,2,1)
  with at(x=s*44,y=5,z=105,turn=s*.43):
   block('wash',0,-6,0,42,48,44,4);tower(0,16,31,24);barb(-12,40,24,4)
   with at(turn=s*pi/2):dorsal(15,10,3,1.35)
  for j in range(3):taper('steel',(s*46,-47,-120+14*j),(s*49,-96+7*j,-141+14*j),4,.6)
 # Axe-like keel and split prow. Paired lances above an eight-mouth launcher and a broad gun raft.
 for s in [-1,1]:
  side('claret',s*24,[(-26,-40),(40,-42),(6,-82),(14,-105),(-18,-86)],14);line('brass',s*32,[(-24,-41),(-14,-84),(14,-105)],2.35)
  with at(x=s*27,y=9,z=140):
   tube('claret',0,0,0,19,56,16,12);tube('brass',0,0,52,19,5,n=12)
   for h in [-7,7]:muzzle(0,h,57,52-h*.58,5.7,True)
 hull('steel',[(123,37,-42,-21),(189,58,-53,-26),(270,70,-66,-34),(295,66,-55,-40)])
 block('wash',0,-26,186,62,32,43,5)
 for y in [-32,-19]:shutter(214,y,4,5.9)
 for s in [-1,1]:
  with at(x=s*45,y=-31,z=239):
   block('blood',0,-8,0,44,17,70,4);dorsal(-4,1,3,1.2)
 for i in range(6):
  x=(i-2.5)*21;block('brass',x,-46,285,20,19,25,3);block('shadow',x,-46,298,15,14,5)
  for u in [-4,4]:muzzle(x+u,-46,298,15,3)
