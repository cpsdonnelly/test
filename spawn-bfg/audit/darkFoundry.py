# Chaos elevation kit: +z prow, y up, dimensions in drawing pixels, length 600.
from voidFoundry import *
from math import atan2
from shapely import LineString
from functools import lru_cache
for c,v in dict(black='171420',shadow='30283D',wash='484052',steel='6C6270',silver='B6ABB0',brass='C38A46',pale='E9C484',claret='661C34',blood='AC3042',flame='FF703F',warp='F04F9E',eye='FFC458').items():
 M[c]=tr.visual.material.PBRMaterial(name=c,baseColorFactor=[*bytes.fromhex(v),255],metallicFactor=.54 if c in ('brass','pale','silver','steel') else .27,roughnessFactor=.41,emissiveFactor={'eye':[1,.43,.06],'warp':[.87,.028,.24],'flame':[.97,.12,.03]}.get(c,[0.,0.,0.]))
@lru_cache(None)
def blank(w,h,d,b):
 b=min(b,.3*min(w,h,d));corner=np.array([w,h,d])*.5
 return tr.convex.convex_hull(np.vstack([(corner-(1-np.eye(3)[i])*b)*tr.creation.box().vertices*2 for i in range(3)]))
def block(c,x,y,z,w,h,d,b=1):put(c,blank(w,h,d,b).copy().apply_translation([x,y,z]))
def hull(c,stations):
 # (fore station, half beam, keel, crest) with a hard lower chine and raised crown
 rings=[]
 for z,w,l,h in stations:
  rings.append([[w*a,l+(h-l)*b,z] for a,b in [(1,.27),(1,.7),(.79,.93),(.46,1),(-.46,1),(-.79,.93),(-1,.7),(-1,.27),(-.69,.05),(-.38,0),(.38,0),(.69,.05)]])
 n=12;f=[]
 for j in range(len(rings)-1):
  a=j*n
  for i in range(n):
   b=a+(i+1)%n;f.extend([(a+i,b,b+n),(b+n,a+n+i,a+i)])
 q=(len(rings)-1)*n
 for i in range(1,n-1):f.extend([(0,i+1,i),(q,q+i,q+i+1)])
 m=tr.Trimesh(np.reshape(rings,(-1,3)),f,process=False)
 if m.volume<0:m.invert()
 put(c,m)
def side(c,x,p,d,b=.9):
 # Profile in z,y; rotate pad normal to x. Holes stay open.
 poly=p if hasattr(p,'area') else Polygon(p)
 if x<0:
  side(c,-x,poly,d,b);P[c][-1].apply_scale([-1,1,1]);return
 pad(c,poly,x-d/2,x+d/2,b);P[c][-1].apply_transform(np.array([[0,1,0,0],[0,0,1,0],[1,0,0,0],[0,0,0,1]]))
def line(c,x,pts,r=1.45):
 for a,b in zip(pts,pts[1:]):beam(c,(x,a[1],a[0]),(x,b[1],b[0]),r,8)
def taper(c,p,q,a,b=.35,n=10):
 m=tr.creation.cone(1,1,n) if b==0 else None
 pts=np.array([[r*cos(i*2*pi/n),r*sin(i*2*pi/n),j*np.linalg.norm(np.subtract(p,q))] for j,r in enumerate((a,b)) for i in range(n)])
 m=tr.convex.convex_hull(pts);rot=tr.geometry.align_vectors([0,0,1],np.subtract(q,p));rot[:3,3]=p;put(c,m.apply_transform(rot))
def muzzle(x,y,z,d,r=3,lance=False):
 tube('black',x,y,z,r*1.32,d*.55,r,12);tube('steel',x,y,z+.42*d,r,d*.54,r*.8,12);tube('brass',x,y,z+.46*d,r*1.16,d*.11,n=12);tube('silver',x,y,z+.86*d,r,d*.14,n=14);tube('warp' if lance else 'black',x,y,z+d-.15,r*.69,.39,n=14)
def tower(z,y,w,h,axe=False):
 # Officer decks, wraparound bridge glass and a capped octagonal cupola.
 with at(y=y,z=z,scale=w/32):
  drum('black',-3,8,15,14,8);drum('brass',4,2,15,n=8);drum('claret',6,h*.47,12,10,8)
  a=h*.47+5;block('wash',0,a,0,32,7,28,2);block('brass',0,a+3,0,33,2,29);block('black',0,a+6,0,31,6,28);block('eye',0,a+6.3,0,31.5,2,28.5)
  for s in [-1,1]:
   for j in [-9,-3,3,9]:block('black',s*15.85,a+6,j,1.1,5,1)
  block('blood',0,a+10,0,33,4,29);drum('steel',a+12,4,12,9,8);drum('brass',a+16,9 if axe else 4,3,.4,8)
def dorsal(z,y,n=1,scale=1):
 with at(y=y,z=z,scale=scale):
  drum('shadow',-5,9,17,14);drum('brass',3,2.6,14);block('steel',0,10,0,26,12,23,3);block('blood',0,16,-1,23,4,22);block('brass',0,18,1,16,1.4,2)
  for j in range(n):muzzle((j-(n-1)/2)*7,11,10,23 if n==1 else 14,4 if n==1 else 2.6,n==1)
def bank(z,x,y,d,typ,n,h=31):
 for s in [-1,1]:
  block('shadow',s*(x-9),y,z,25,h,d-1,2);block('brass',s*x,y-h/2,z,9,3,d-1);block('steel',s*(x-4),y+h/2,z,19,4,d-1)
  for i in range(n):
   pitch=d/n;t=z+(i-(n-1)/2)*pitch
   with at(s*x,y,t,s*pi/2):
    block('claret',0,0,2,pitch-1,h-1,10,2);block('steel',0,0,7,pitch-3,h*.71,4,1.4);block('black',0,0,9,pitch-6,h*.52,3)
    block('blood',0,h*.5,-4,pitch-2,5,19);block('brass',0,h*.5+2.7,-5,pitch*.64,1.5,3)
    if typ=='L':
     tube('brass',0,0,10,7.6,4,6.3,12);muzzle(0,0,13,18,4,True)
    else:
     for u in [-1,1]:muzzle(u*min(4,pitch*.18),0,10,9,2.42)
    if i: block('brass',pitch/2,0,7,1.7,h*.83,2.6)
def hangar(z,x,y,d,n):
 # angled flight deck with a projecting breakwater edge; broadside doors recessed under it
 for s in [-1,1]:
  p=Polygon([(s*(x-17),z-d*.48),(s*(x+9),z-d*.48),(s*(x+35),z-d*.19),(s*(x+28),z+d*.48),(s*(x-17),z+d*.48)])
  pad('brass',p,y+6,y+11);pad('blood',p.buffer(-2),y+10,y+13);pad('shadow',p,y-13,y-9);pad('brass',p,y-14,y-12,.45)
  block('steel',s*x,y,z,22,25,d*.94);block('wash',s*(x+15),y,z,20,19,d*.84)
  for a,b in [((x+9,z-d*.48),(x+35,z-d*.19)),((x+35,z-d*.19),(x+28,z+d*.48))]:
   u,v=b[0]-a[0],b[1]-a[1];cnt=1 if u>0 else n;w=np.hypot(u,v)/cnt
   for i in range(cnt):
    t=(i+.5)/cnt
    with at(s*(a[0]+u*t),y-1,a[1]+v*t,s*atan2(v,-u)):
     block('steel',0,0,-4,w-.4,20,7);block('black',0,0,-.7,w-3,13,2);block('eye',0,-5,.45,w-6,1,1);block('brass',0,8,-1,w-1,2,3)
  beam('pale',(s*(x+8),y+13,z-d*.41),(s*(x+31),y+13,z-d*.17),1.4);beam('brass',(s*(x+31),y+13,z-d*.17),(s*(x+7),y+13,z+d*.36),1.4)
def fish(z,y,cols=3,r=4.5):
 for j in range(cols):
  for k in [-1,0,1]:
   x=(j-(cols-1)*.5)*r*2.23;h=y+k*r*2.18
   lathe('brass',x,h,z,[(-9,r),(-1,r),(0,r*.88),(0,r*.72),(-4,r*.68)],True,16);tube('black',x,h,z-4.5,r*.71,.8,n=16)
def drives(z,y,r,cols=2):
 for j in range(cols):
  x=(j-(cols-1)/2)*r*2.32
  for dy in [-1,1]:
   h=y+dy*r*1.13
   lathe('steel',x,h,z,[(0,r),(.22*r,r),(r*.52,r*.86),(1.15*r,r*.84),(2.5*r,r*1.1)],True,20)
   tube('brass',x,h,z-.5,r*1.05,3,n=20);tube('black',x,h,z-1,r*.88,2,n=20);tube('warp',x,h,z-1.3,r*.69,1,n=20);tube('eye',x,h,z-1.5,r*.36,1,n=20)

def ninePorts(rows=(5,4)):
 # Narrowing ram with a flush two-tier torpedo deck, staggered five over four.
 from shapely.geometry import Point,Polygon
 from shapely.ops import triangulate
 outer=[(-26,5),(-22,12),(22,12),(26,5),(20,-10),(16,-12),(-16,-12),(-20,-10)]
 def ring(z,w,h):return [[x*w,y*h,z] for x,y in outer]
 rings=[ring(202,1.53,1.72),ring(245,1.26,1.34),ring(297,1,1),ring(299,.974,.94)]
 for j,(a,b) in enumerate(zip(rings,rings[1:])):
  for i in range(8):
   m=tr.Trimesh([a[i-1],a[i],b[i],b[i-1]],[[0,1,2],[2,3,0]],process=False)
   if np.dot(m.face_normals[0,:2],m.vertices.mean(0)[:2])<0:m.invert()
   put('brass' if j==2 else ('steel' if i in [0,4] else 'claret'),m)
 plate=Polygon([p[:2] for p in rings[-1]])
 for count,y in ([(rows[0],4.6),(rows[1],-4.6)] if len(rows)==2 else [(rows[0],0)]):
  for i in range(count):
   x=(i-(count-1)*.5)*(9.4 if len(rows)==2 else 40/rows[0])
   plate=plate.difference(Point(x,y).buffer(4.16,quad_segs=8))
   def bore(c,z1,r1,z2,r2):
    v=[[x+r*np.cos(a),y+r*np.sin(a),z] for z,r in [(z1,r1),(z2,r2)] for a in np.arange(32)*np.pi/16]
    f=[]
    for h in range(32):
     b=(h+1)%32;f.extend([[h,b,b+32],[h,b+32,h+32]])
    put(c,tr.Trimesh(v,f,process=False))
   bore('silver',299,4.18,298.2,3.62)
   bore('black',298.2,3.62,292,3.55)
   tube('black',x,y,291.8,3.6,.6,n=32)
 tris=[[[x,y,299] for x,y in t.exterior.coords[:3]] for t in triangulate(plate) if plate.covers(t)]
 m=tr.Trimesh(np.reshape(tris,(-1,3)),np.arange(3*len(tris)).reshape(-1,3),process=False)
 assert abs(m.area-plate.area)<.01
 put('steel',m)


def inset(z,y,w,h,d,rows):
 offsets={c:len(v) for c,v in P.items()}
 ninePorts(rows)
 for c,v in P.items():
  for piece in v[offsets.get(c,0):]:
   piece.apply_scale([w,h,d]);piece.apply_translation([0,y,z-299*d])
