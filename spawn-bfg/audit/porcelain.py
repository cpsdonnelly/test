# Protector yard. Plan in full-span 600 units. Positive z is the nose of an imported hull.
import numpy as np, trimesh as tr, shapely as sh, subprocess,re,concurrent.futures
from pathlib import Path
from shapely import Polygon,LineString,Point,box
from math import sin,cos,pi
from collections import defaultdict
from functools import lru_cache
colors={'porcelain':'FAFBFA','milk':'EEF3F7','silver':'D8E2EB','grey':'AEBFCC','slate':'73899E','blue':'BFD4E6','ocean':'415F78','black':'1B2E43','seam':'415466','glass':'143554','cyan':'70DAFB','drive':'89ECFF','amber':'F9A953'}
M={k:tr.visual.material.PBRMaterial(name=k,baseColorFactor=[*bytes.fromhex(v),255],metallicFactor=.31 if k in ['slate','ocean','seam','grey'] else .065,roughnessFactor=.38 if k!='glass' else .16,emissiveFactor={'cyan':[.04,.37,.59],'drive':[.08,.65,.88],'amber':[.72,.26,.04]}.get(k,[0.,0.,0.])) for k,v in colors.items()}
P=defaultdict(list)
def put(c,m):P[c].append(m)
def rect(x,z,w,d,r=0):
 p=box(x-w/2+r,z-d/2+r,x+w/2-r,z+d/2-r);return p.buffer(r,quad_segs=4) if r else p
def pad(c,p,bot,top,b=1):
 if p.is_empty:return
 if p.geom_type=='MultiPolygon':
  for q in p.geoms:pad(c,q,bot,top,b)
  return
 if p.area<.1:return
 b=min(b,(top-bot)*.42);inside=p.buffer(-b,join_style=2)
 if inside.is_empty:inside=p;b=0
 fs=[]
 def face(q,h,flip=False):
  for f in sh.constrained_delaunay_triangles(q).geoms:
   a=np.asarray(f.exterior.coords)[:3];w=np.array([[x,h(x,z) if callable(h) else h,z] for x,z in a]);
   if bool(np.cross(w[1]-w[0],w[2]-w[0])[1]<0)!=flip:w=w[::-1]
   fs.append(w)
 face(inside,top);face(p,bot,True)
 if b:face(p.difference(inside),lambda x,z:top-b if p.boundary.distance(Point(x,z))<1e-5 else top)
 for r in (p.exterior,*p.interiors):
  a=list(r.coords)
  for (x,z),(u,v) in zip(a,a[1:]):
   q=[[x,bot,z],[x,top-b,z],[u,top-b,v],[u,bot,v]]
   if r.is_ccw==(r==p.exterior):q.reverse()
   fs.extend([[q[0],q[1],q[2]],[q[2],q[3],q[0]]])
 m=tr.Trimesh(np.reshape(fs,(-1,3)),np.arange(3*len(fs)).reshape(-1,3));m.fix_normals();put(c,m)
def tile(c,x,z,w,d,bot,top,r=1.8,b=.85):pad(c,rect(x,z,w,d,min(r,min(w,d)*.46)),bot,top,b)
def lathe(c,x,y,z,profile,axial=False,n=24):
 rings=np.array([[(x+r*cos(i*2*pi/n),y+(r*sin(i*2*pi/n) if axial else h),z+(h if axial else r*sin(i*2*pi/n))) for i in range(n)] for h,r in profile]);fs=[]
 for j in range(len(rings)-1):
  for i in range(n):
   a=j*n+i;b=j*n+(i+1)%n;fs.extend([[a,b,b+n],[a,b+n,a+n]])
 a=(len(rings)-1)*n
 for i in range(1,n-1):fs.extend([[0,i+1,i],[a,a+i,a+i+1]])
 m=tr.Trimesh(rings.reshape(-1,3),fs,process=False)
 if not axial:m.invert()
 put(c,m)
def disc(c,x,z,y,r,h,n=24):lathe(c,x,y,z,[(0,r),(.73*h,r),(h,r*.83)],False,n)
def tube(c,x,y,z,r,d,r2=None,n=20):lathe(c,x,y,z,[(0,r),(d,r if r2==None else r2)],True,n)
def bore(x,y,z,r):
 tube('grey',x,y,z-2,r,3,r*.92);tube('black',x,y,z+.93,r*.77,.32)
def plates(outline,depth,top):
 # Unbroken skin, with the silver lower lip following the chine.
 pad('silver',outline.buffer(-.8),-depth-1,-depth+3,1.6)
 pad('porcelain',outline,-depth+2,top,2.8)
def mirror():
 for c,v in list(P.items()):
  for m in v.copy():put(c,m.copy().apply_scale([-1,1,1]))
def retract(x,z,y,n=2):
 # recessed split linear accelerators
 tile('grey',x,z,14,34,y-.5,y+2,4);tile('ocean',x,z+1,10,31,y+1.8,y+2.7,3)
 for a in [-3,3]:tile('slate',x+a,z+3,3.5,31,y+2.5,y+5,1)
def protector(k):
 phase=k in ['ryzonProtector','revivalProtector'];mine='Mine' in k;third=k=='revivalProtector'
 # arced shoulders coming back to two fine, swept tips
 rim=[(52,117),(155,99),(156,112),(183,92),(209,70),(235,44),(257,14),(273,-15),(288,-49),(297,-84),(300,-110),(300,-125),(298,-129),(294,-130),(276,-119),(258,-110),(230,-101),(202,-97),(172,-96),(137,-99),(100,-105),(65,-114),(42,-114)]
 plates(Polygon(rim),10,10)
 # Broad U sockets at leading wing edges and stepped pulse muzzles
 x=249;z=10
 tile('seam',x,z-16,25,55,8,11,11);tile('silver',x,z-17,21,50,10,13,9)
 lathe('slate',x,9,z,[(-33,5),(-31,8),(-8,9),(4,8),(10,6)],True)
 tile('blue',x,z-13,8,21,15,18,3);tube('ocean',x,9,z+7,6,15,5);tube('grey',x,9,z+20,5.8,4);tube('black',x,9,z+24,3.9,1);tube('cyan',x,9,z+25,1.9,.5)
 for i in range(5):
  xx=63+i*19;zz=117-(xx-52)*18/103
  # angled grille face follows wing sweep
  at={c:len(v) for c,v in P.items()};tile('black',xx,zz,15.8,3,-6.5,6,.75);tile('slate',xx,zz+1,13,1.5,-5.9,-4.2,.3)
  if not phase:tile('amber' if mine else 'cyan',xx,zz+1.6,9,.75,-4,-2.7,.2)
  if mine:disc('amber',xx,zz+1.6,-2,2.4,4,12)
  rot=tr.transformations.rotation_matrix(.173,[0,1,0],[xx,0,zz]);
  for c,v in P.items():
   for m in v[at.get(c,0):]:m.apply_transform(rot)
 # hidden edges arc up and thin at tips
 for v in P.values():
  for m in v:
   u=m.vertices;u[:,1]=u[:,1]*(1-.62*np.clip((u[:,0]-158)/142,0,1))+.00145*np.maximum(u[:,0]-176,0)**2
 # dorsal superstructure: nested shoulders enclose heat exchangers
 pad('milk',Polygon([(16,-130),(57,-130),(69,-119),(69,-36),(57,-26),(57,6),(23,6),(23,41),(12,41)]),-10,22,4)
 tile('seam',38,39,33,116,-14,15,9);tile('porcelain',38,37,31,117,14,18,9)
 retract(43,60,18);tile('slate',42,94,16,18,-8,12,4)
 for dx in [-3.7,3.7]:tube('ocean',42+dx,3,98,3.4,10);tube('black',42+dx,3,108,2.3,.8)
 if phase:
  tile('seam',98,77,54,24,9,12,3);tile('black',98,78,49,19,11,13,3)
  for x in ([86,110] if not third else [98]):tile('cyan',x,85,19,1.8,12,14,.5)
 # engine throats on the underside of rear ledge
 for xx in (22,51):
  tile('slate',xx,-116,26,38,-13,13,4);tile('black',xx,-135,22,4,-10,10,1)
  for yy in [-4,4]:tile('drive',xx,-137,17,1.5,yy-1.7,yy+1.7,.67)
 mirror()
 tile('silver',0,-16,110,229,-17,10,17,3);tile('milk',0,-20,64,235,7,18,13,3)
 tile('seam',0,-29,41,131,17,21,8);tile('porcelain',0,-21,29,143,20,28,8,3)
 tile('silver',0,19,20,126,21,29,8,2);tile('black',0,4,10,63,28,30,4);tile('blue',0,3,6,56,29,31,2)
 for a in [-1,1]:
  tile('grey',a*23,50,12,38,17,21,4);tile('slate',a*23,53,9,29,20,22,4)
  tile('blue',a*29,-15,7,58,21,23,2)
  if not third:retract(a*16,56,21)
 # command saucer and small dorsal instrument pod
 disc('silver',0,-93,18,34,9,44);disc('glass',0,-93,26,30,9,44);disc('blue',0,-93,31,30.3,1.6,44)
 lathe('porcelain',0,34,-93,[(0,31),(3,31),(7,27),(9,18),(10,6)],False,44)
 # chin launchers
 tile('slate',0,89,55,28,-13,6,5)
 n=4 if third else 5
 for j in range(n):bore((j-(n-1)/2)*10,0,103,4.5)
 # quiet ventral keel and maintenance hatches
 tile('grey',0,-18,49,178,-22,-15,16);disc('slate',0,-20,-25,21,5);disc('silver',0,-20,-26,14,4)
# Shared emitter pits, armoured engines, paired gun turrets and panel treatment.
def fan(poly,depth,height):plates(Polygon(poly),depth,height)
def tip():
 # whole outboard chine bends upward after the wing roundel
 for v in P.values():
  for m in v:
   u=m.vertices; a=np.clip((u[:,0]-237)/65,0,1);u[:,1]=u[:,1]*(1-.55*a)+.009*np.maximum(0,u[:,0]-251)**2
def badge(x,z,r,y):
 disc('slate',x,z,y-.6,r,2,36);disc('milk',x,z,y+1.3,r*.73,1,32);disc('slate',x,z-r*.28,y+2.2,r*.32,1,24);tile('slate',x,z+r*.34,r*.16,r*.73,y+2,y+3,.6,.2)
def engine(x,z,y,w,l,h):
 # rounded rectangles lofted between narrowing stations
 def section(z0,ww,hh):
  r=min(ww*.21,hh*.29);return [[x+sx*(ww*.5-r)+r*cos(t),y+sy*(hh*.5-r)+r*sin(t),z+z0] for j,(sx,sy) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]) for t in np.linspace(j*pi/2,(j+1)*pi/2,6)]
 def housing(c,a,b,wa,wb,ha,hb):put(c,tr.convex.convex_hull(section(a,wa,ha)+section(b,wb,hb)))
 housing('seam',-4,l-1.2,w*.94,w*.66,h*.93,h*.62)
 housing('milk',0,.69*l,w,w,h,h)
 housing('porcelain',.69*l,l,w,.69*w,h,h*.64)
 housing('black',-6,-3,w*.83,w*.83,.75*h,.75*h)
 tile('drive',x,z-6.6,w*.65,2,y-h*.105,y+h*.105,.8)
def gun(x,z,y,kind='rail',r=1):
 # Local surfaces share a common swivel bearing.
 at={c:len(v) for c,v in P.items()}
 disc('slate',0,0,-1,12,5);disc('silver',0,0,3.5,10,8.5)
 if kind=='rail':
  for xx in [-4,4]:
   tile('seam',xx,13,5.8,23,6,11,1)
 elif kind=='ion':
  tube('ocean',0,8,5,5,20,5);tube('cyan',0,8,24.6,3,1.65)
 else:
  for xx in [-4,4]:tube('grey',xx,8,4,4.1,12);bore(xx,8,16,3.75)
 for c,v in P.items():
  for m in v[at.get(c,0):]:m.apply_scale(r);m.apply_translation([x,y,z])
def hook(x,z,y):
 tile('seam',x,z,30,29,y-2,y+4,6);tile('glass',x,z,19,22,y+3,y+6,2)
 for a in [-1,1]:tile('grey',x+a*11,z,6,30,y+3,y+11,3);tile('silver',x+a*9,z+7,8,14,y+10,y+14,3)
 tile('cyan',x,z,6,17,y+5,y+7,2)
def spine(c,stations):
 # Continuous elliptical hull with swept shoulders
 v=[];fs=[];n=40
 for j,(z,w,h,y) in enumerate(stations):
  for i in range(n):v.append([w*cos(i*2*pi/n),y+h*sin(i*2*pi/n),z])
  if j:
   for i in range(n):
    a=(j-1)*n+i;b=(j-1)*n+(i+1)%n;fs.extend([[a,b,b+n],[a,b+n,a+n]])
 a=(len(stations)-1)*n
 for i in range(1,n-1):fs.extend([[0,i+1,i],[a,a+i,a+i+1]])
 put(c,tr.Trimesh(v,fs,process=False))
def band(x,z,w,d,y,angle=0,c='grey'):
 tile(c,x,z,w,d,y-.45,y+.7,.5,.22)
 if angle:P[c][-1].apply_transform(tr.transformations.rotation_matrix(angle,[0,1,0],[x,0,z]))
def emissary(k):
 volley=k=='marauderVolley';phase=k in ['mantisDive','marauderVolley','revivalEnvoy'];trap=k=='envoyTrap';mine='Mine' in k;grav='Grav' in k or phase;ion='Ion' in k
 # Swept triangular fan with recurved tips.
 fan([(26,-109),(141,-120),(190,-119),(235,-123),(263,-131),(284,-151),(298,-152),(300,-111),(292,-82),(279,-57),(254,-24),(230,3),(213,22),(206,21),(173,48),(137,74),(103,96),(79,117),(52,151),(23,148)],
 11,12)
 badge(215,-91,27,12)
 for i in range(3):
  x=125+29*i;z=78-21*i
  at={c:len(v) for c,v in P.items()};tile('ocean',x,z,31,5,-7,7,.7);tile('cyan',x,z+2,27,2,-3,-1,.6)
  for c,v in P.items():
   for m in v[at.get(c,0):]:m.apply_transform(tr.transformations.rotation_matrix(.638,[0,1,0],[x,0,z]))
 tip()
 engine(38,-178,13,71,134,60);engine(119,-138,7,39,65,36)
 pad('silver',Polygon([(36,-109),(79,-100),(101,-66),(93,-20),(71,3),(37,12)]),9,21,3)
 if not volley:gun(78,-29,21,'rail',1.08)
 if not phase and not trap:gun(146,-41,12,'rail',.95)
 if volley:gun(125,-38,12,'fish',1.11)
 elif ion:gun(119,-69,12,'ion',1.14)
 elif not phase and not trap:hook(119,-54,12)
 elif trap:
  tile('seam',115,-31,45,30,11,16,3);tile('black',115,-31,37,22,15,17,3);band(115,-23,30,2,17,0,'cyan')
 if phase:band(109,12,5,36,12,.87,'slate')
 # Leading prongs flare out to a shallow double arc like the reference.
 p=Polygon([(0,122),(44,124),(50,143),(56,156),(65,168),(78,178),(94,184),(112,186),(129,185),(147,180),(156,179),(157,185),(147,221),(143,225),(128,219),(109,216),(90,216),(71,218),(54,222),(30,230),(15,234),(0,235)])
 pad('milk',p,-7,7,3)
 tile('blue',141,222,9,6,-4,4,2);tile('cyan',141,225,6,2,-2,2,.75)
 mirror()
 spine('porcelain',[(-126,29,24,7),(-81,49,35,8),(-38,58,37,5),(0,57,35,3),(53,51,32,2),(104,44,25,2),(144,39,18,0),(174,37,15,0),(203,30,12,0),(219,21,9,0),(226,9,4,0)])
 spine('seam',[(-100,12,4,41),(-60,13,5,42),(-20,13,5,40),(37,10,4,33),(72,9,3,29),(127,7,2,21)])
 # sloped T pylon and outrigger antennae, as on the two supplied views
 tile('glass',0,-40,27,57,37,46,10);band(0,-40,17,44,46,0,'cyan')
 for c,w,d,y,h in [('milk',16,28,41,88),('silver',17,29,87,92)]:
  tile(c,0,-42,w,d,y,h,6);v=P[c][-1].vertices;v[:,2]-=(v[:,1]-43)*.43
 tile('slate',0,-61,67,10,69,74,4);tile('silver',0,-61,69,11,73,78,5)
 if grav or trap:
  tile('grey',0,213,47,23,-6,8,5)
  for i in range(3):bore((i-1)*14,1,225,6.3)
 else:
  for x in [-35,35]:
   tile('grey',x,213,35,25,-10,6,6);tile('black',x,226,30,3,-7,4,1);tile('amber' if mine else 'cyan',x,228,24,2,-6,-4,.8)
   if mine:
    for dx in [-7,7]:tube('slate',x+dx,-1,227,4,4);tube('amber',x+dx,-1,231,2,1)
 if phase:
  tile('grey',0,79,28,37,23,34,5);tile('black',0,79,21,28,33,35,4);band(0,90,17,2,35,0,'cyan')
  if k=='mantisDive':
   for z in [29,44,59]:disc('ocean',0,z,32,7,9);disc('cyan',0,z,40,5,2)
 if trap or (phase and k!='mantisDive'):gun(0,136,18,'rail',.96)
def custodian(k):
 revival=k=='revivalCarrier'
 # blade cutouts at the wing root; kicked-up wingtips
 fan([(26,-124),(141,-122),(180,-121),(210,-120),(239,-125),(260,-133),(283,-149),(298,-149),(300,-129),(298,-114),(291,-93),(277,-69),(253,-43),(251,-32),(223,-10),(198,11),(180,29),(162,58),(151,84),(145,101),(122,121),(95,119),(64,54),(31,27)],
 12,13)
 badge(228,-104,21,13)
 # flanking flight deck exits with light strips
 for j in range(2 if revival else 3):
  x=192+20*j;z=16-17*j;at={c:len(v) for c,v in P.items()}
  tile('silver',x,z,27,11,-10,10,2);tile('black',x,z+5,22,5,-8,7,1);tile('glass',x,z+7,18,2,-5,5,.7);tile('cyan',x,z+8,16,1,-5,-3,.4)
  for c,v in P.items():
   for m in v[at.get(c,0):]:m.apply_transform(tr.transformations.rotation_matrix(.69,[0,1,0],[x,0,z]))
 tip()
 engine(101,-158,7,65,130,51)
 # parallel hulls with open rectangular mouths, inward cooling vents
 outrigger=Polygon([(70,-76),(122,-77),(134,-42),(133,61),(127,84),(125,169),(119,198),(113,204),(77,204),(69,198),(64,137),(67,96),(72,58)])
 pad('silver',outrigger,-18,15,4);pad('porcelain',outrigger.buffer(-.9),13,24,4)
 tile('seam',95,199,45,14,-14,19,5);tile('black',95,206,41,3,-11,16,1);tile('slate',95,207,34,2,-10,-8,1)
 band(95,184,23,33,24,0,'seam')
 for i in range(3):tile('glass',66,82+i*18,4,14,-3,9,1);tile('cyan',64,82+i*18,1.4,11,-2,0,.6)
 tile('slate',103,-36,39,113,23,35,9);tile('milk',103,-34,37,116,29,43,8,4)
 tile('seam',103,23,29,4,27,41,1);tile('black',103,25,25,2,28,39,.6)
 tile('seam',103,-37,20,88,42,44,5);gun(103,-47,44,'rail',1.04);gun(103,-5,44,'ion',1.15)
 for i in range(2 if not revival else 1):gun(147+30*i,-76+27*i,13,'rail',.88)
 # four arched launcher tubes on either side of the spine
 tile('milk',50,-34,54,143,-14,21,6,3);tile('grey',50,0,47,42,21,25,5)
 for x in [33,44,55,66]:
  tube('seam',x,25,-17,5.4,44);tube('silver',x,25,-16,5.6,19);bore(x,25,27,5.2)
 mirror()
 engine(0,-163,4,64,109,54)
 spine('milk',[(-123,23,23,8),(-80,35,33,6),(-39,37,38,5),(10,31,36,3),(36,26,31,2),(58,24,23,0),(64,21,16,0)])
 tile('seam',0,0,17,86,30,38,6);tile('grey',0,-2,15,52,34,43,4)
 # deep recessed black tracking dish with constellation of lights
 tile('silver',0,69,51,95,-20,-6,12)
 lathe('porcelain',0,-16,108,[(0,49),(3,55),(9,57),(16,54),(21,50)],False,64)
 disc('seam',0,108,4,49,2,64);disc('glass',0,108,6,46,1,64);disc('black',0,108,7,42,1.5,64)
 for n,r in [(5,27)]:
  for i in range(n):
   x=sin(2*pi*i/n)*r;z=108+cos(2*pi*i/n)*r;disc('ocean',x,z,8,3.3,1,12);disc('drive',x,z,9,3,1.6,12)
 disc('cyan',0,108,8,3,2)
 # signal tower: triple aerial and wraparound glass
 lathe('silver',0,34,-66,[(0,15),(6,13),(22,8),(27,10)],False)
 disc('seam',0,-66,60,21,5,36);disc('glass',0,-66,64,20,6,36);disc('cyan',0,-66,67,20.4,1.6,36);disc('milk',0,-66,70,21,6,36);disc('grey',0,-66,76,13,3)
 for x in [-10,0,10]:
  lathe('slate',x,77,-66,[(0,2.7),(7,1.9),(18 if x else 23,.9)],False,12);P['slate'][-1].vertices[:,2]-=(P['slate'][-1].vertices[:,1]-77)*.34
 for x in [-88,0,88]:
  at={c:len(v) for c,v in P.items()};hook(x,-20,16 if x else 29)
  for c,v in P.items():
   for m in v[at.get(c,0):]:m.apply_scale([1,-1,1])
def hero(k):
 rails='Rails' in k;mine='Mine' in k
 # elongated Merchant Fleet cruiser, semicircular forward shield with two cutaway ports.
 theta=np.linspace(0,pi/2,49);outline=Polygon([(0,161),(137,161),(147,167),(147,186)]+[(147*cos(t),186+122*sin(t)) for t in theta]+[(0,307)]).buffer(0)
 outline=outline.difference(Point(70,294).buffer(17,quad_segs=14))
 plates(outline,10,10)
 for x,z in [(70,294)]:
  o=Point(x,z).buffer(18.6,quad_segs=16).intersection(outline)
  pad('cyan',o,-1,1,.25)
  for j in [-5,5]:pad('blue',o.buffer(.24),j-.7,j+.7,.25)
 # Second upper swept plate wraps partway around base of command deck.
 shoulder=Polygon([(0,168),(81,170),(109,184),(88,211),(43,230),(23,253),(0,256)])
 pad('seam',shoulder,9,13,2);pad('silver',shoulder.buffer(-2),12,17,2)
 pad('milk',Polygon([(11,179),(69,178),(95,188),(81,201),(52,217),(27,218),(15,231)]),16,22,2)
 # The little shield elements on either side of the centre spine
 tile('seam',46,148,40,47,-10,12,9);tile('silver',46,149,37,40,9,19.4,8)
 for i in range(2):
  z=52-i*110
  tile('seam',54,z,78,91,-11,8.5,12)
  tile('silver',62,z,84,79,-14,12,9)
  tile('milk',72,z,65,72,8,14,10)
  tile('grey',86,z,40,74,-16,15,11,2)
  for j in [-1,1]:
   zz=z+j*18
   disc('silver',94,zz,14,16,8)
   at={c:len(v) for c,v in P.items()};gun(94,zz,22,'rail' if rails else 'ion',1.05)
   for c,v in P.items():
    for m in v[at.get(c,0):]:m.apply_transform(tr.transformations.rotation_matrix(pi/2,[0,1,0],[94,0,zz]))
  # broad transverse bulkhead with sept roundels
  b=z+49
  tile('grey',61,b,104,24,-23,23,6,3);tile('milk',61,b,96,28,-19,20,6,3);tile('seam',110,b,12,30,-22,22,3)
 # Icy blue underside of outboard landing pods, 1 per side
 tile('seam',59,-144,72,87,-19.5,17,13);tile('milk',60,-144,75,80,-18,22,10,4)
 tile('silver',96,-144,13,78,-17.5,18.6,4);tile('black',103,-144,4,65,-14,13,1.5);tile('glass',105.5,-144,2,60,-9.8,8,.8)
 tile('amber' if mine else 'cyan',107,-144,2,53,-9.5,-7,.8)
 if mine:
  for z in [-158,-130]:
   disc('slate',102,z,-6,8,12);disc('amber',102,z,5,6,2)
 # shoulder of the drive cradle extends into two half-discs
 disc('seam',92,-249,-11,39,19,40);disc('milk',92,-249,7,39,7,40);disc('grey',92,-249,13,22,2)
 engine(64,-327,10,76,130,65)
 mirror()
 # pressurised central run, collared in sections
 tile('seam',0,-47,47,494,-19.1,18,14);tube('grey',0,7,-278,24,474)
 tube('milk',0,7,-212,25.5,403)
 for z in [-188,-101,-9,101,155]:tube('silver',0,7,z-12,29,23)
 engine(0,-339,7,49,94,51)
 # centreline batteries and shield bridge
 for z in [41,-85]:
  tile('milk',0,z,56,47,22,40,12);gun(0,z,40,'rail',1.49)
 tile('silver',0,202,46,111,9,29,13,3);disc('seam',0,201,25,27,9);disc('porcelain',0,201,33,25,8);disc('grey',0,201,40,19,6)
 tile('silver',0,204,17,19,44,66,6);tile('glass',0,202,58,22,59,69,9);band(0,213,43,2,65,0,'cyan');tile('milk',0,202,62,24,68,76,10,3);tile('grey',0,202,27,20,75,79,8)
 tile('silver',0,300,97,19,-13,7,5)
 for i in range(6):bore((i-2.5)*15,0,310,6.4)
 # narrow lower rail, tucked under foredeck
 tile('seam',0,286,16,105,-16,-9,4);tile('silver',0,330,19,22,-18,-8,4);tile('glass',0,341,14,3,-15,-10,1)
def explorer(k):
 bor=k=='borKan257';lyt=k=='lytanExplorer';doors=2 if bor else 3 if lyt else 4
 # Merchant Fleet bow: solid half saucer under the projecting dock arms
 theta=np.linspace(0,pi/2,51);bow=Polygon([(0,206),(108,206),(112,211)]+[(112*cos(t),228+123*sin(t)) for t in theta]).buffer(0)
 plates(bow,12,12)
 inner=Polygon([(0,210),(83,210)]+[(88*cos(t),231+86*sin(t)) for t in theta]).buffer(0)
 pad('seam',inner,11,15,1);pad('milk',inner.buffer(-2),14,21,2.6)
 arm=Polygon([(39,196),(118,197),(138,202),(171,208),(187,207),(192,213),(188,241),(166,242),(136,246),(104,250),(90,261),(47,267)])
 pad('silver',arm,-7,22,3);pad('seam',arm.buffer(-3),21,24,1)
 pad('milk',arm.buffer(-4),23,28,2)
 tile('grey',177,210,32,77,-12,21,11,4);tile('silver',177,225,34,55,13,29,9)
 disc('glass',177,244,-8,17,37);disc('cyan',177,244,4,17.4,3);disc('slate',177,244,28,15,4)
 for x in [169,185]:tile('seam',x,182,11,30,-3,28,4)
 gun(63,251,28,'rail',1.06)
 # Three fishbone stations. First rack of railguns, middle flight deck, aft docking cradles.
 for j,z in enumerate([116,-24,-164]):
  tile('seam',58,z,92,123,-16,12,11,4);tile('silver',62,z,79,110,-19,17,9,3)
  for a in [-1,1]:
   zz=z+a*52
   tile('grey',68,zz,111,24,-25,24,7,3);tile('milk',68,zz,103,26,-22,21,6,3);tile('seam',118,zz,18,29,-24,26,4,3)
  if j==0:
   tile('slate',81,z,53,82,15,22,7)
   for zz in [z-28,z,z+28]:
    tile('silver',83,zz,63,25,20,27,6);at={c:len(v) for c,v in P.items()};gun(89,zz,27,'rail',1.07)
    for c,v in P.items():
     for m in v[at.get(c,0):]:m.apply_transform(tr.transformations.rotation_matrix(pi/2,[0,1,0],[89,0,zz]))
  elif j==1:
   tile('seam',102,z,95,88,-22,20,9);tile('porcelain',106,z,95,85,-20,19,7);tile('black',154,z,6,79,-14,14,2)
   for i in range(doors):
    zz=z+(i-(doors-1)*.5)*19
    tile('grey',129,zz,52,18,17,24,3);tile('glass',157,zz,3,16,-12,12,1);tile('cyan',159,zz,1.7,14,-8,-4,.6);tile('grey',159,zz,2,15,7,9,.7)
  else:
   tile('silver',83,z,63,80,-24,22,11);tile('grey',102,z,39,72,-18,25,8);tile('seam',104,z,25,47,23,26,4);tile('blue',104,z,19,42,25,27,4);band(104,z,12,4,27,0,'cyan');hook(66,z,22)
 # Broad fluted engine blocks + ventral fins
 tile('seam',54,-287,92,120,-25,32,16);engine(63,-379,6,79,137,68)
 tile('silver',108,-302,30,76,-21,26,10);tile('seam',118,-302,16,70,-19,20,6)
 for i in range(4):
  x=39+16*i;tube('slate',x,-28,-287,7,72);tube('glass',x,-28,-216,5,3)
 mirror()
 tile('seam',0,-42,57,586,-22,19,18);tube('slate',0,7,-326,28,572)
 tube('milk',0,7,-292,30,515)
 for z in [-236,-94,46,186]:tube('silver',0,7,z-11,34,21)
 for z in [116,-24,-164]:
  tile('silver',0,z,63,81,28,39,14,4);tile('milk',0,z,51,58,37,48,13);disc('grey',0,z,47,18,5);disc('milk',0,z,51,16,6)
 if lyt:
  for z in [-164,-24,116]:gun(0,z,57,'rail',1.37)
 else:hook(0,-164,57)
 engine(0,-400,7,49,136,57)
 tile('seam',0,244,65,102,20,34,16,4);tile('silver',0,247,61,99,33,40,16)
 disc('slate',0,226,38,32,7);disc('glass',0,226,44,30,11);disc('cyan',0,226,50,30.4,2.5);disc('milk',0,226,55,29,8);disc('silver',0,226,62,20,6)
 tile('glass',0,277,56,21,39,49,7);tile('porcelain',0,277,58,23,48,54,8);tile('cyan',0,288,41,2,44,46,1)
 if bor:
  tile('grey',0,344,99,15,-13,10,5)
  for i in range(8):bore((i-3.5)*11.5,0,352,5.3)
 if lyt:gun(0,301,19,'rail',1.1)
def merchant(k):
 ion='Ion' in k
 # u9wcuw5q1, plan relative to the centre of the spinal collar. Orcas not part of this model.
 # Low rounded transverse fore shield; inset second crescent and engraved steps.
 theta=np.linspace(0,pi/2,30)
 bow=Polygon([(0,169),(119,169),(132,173),(140,182)]+[(140*cos(t),197+58*sin(t)) for t in theta]).buffer(0)
 plates(bow,13,12)
 ring=Polygon([(0,172),(107,172),(115,177),(115,188)]+[(115*cos(t),188+42*sin(t)) for t in theta]).buffer(0)
 pad('slate',ring,11.5,15,1.5);pad('milk',ring.buffer(-1.8),14.7,18,1.4)
 pad('silver',Polygon([(0,187),(67,184),(84,188),(78,195),(31,210),(0,210)]),17.3,21,1)
 # Two underslung prow rails seated below the lip.
 tile('grey',74,227,27,33,-22,-10,7,2);tile('ocean',74,242,19,29,-20,-14,4)
 for x in [70,78]:
  tile('silver',x,253,6.5,35,-20.5,-13.5,1.5);tile('black',x,266,4,11,-19,-15,1);tile('cyan',x,271,2.4,2,-18,-16,.45)
 # Forward rib. Twin rotating dorsal rail turrets splayed outboard.
 tile('seam',48,54,78,135,-15.4,12,12);tile('silver',49,53,84,120,-13.6,14.7,12,2.2)
 for z in [18,83]:
  tile('milk',61,z,64,58,13.7,21,9,2);tile('grey',79,z,42,45,6,23,12,2)
  disc('seam',80,z,22,19,3);disc('milk',80,z,24,17,5)
  if z==18:
   disc('slate',80,z,28,16,7);disc('milk',80,z,34,16,12);disc('grey',80,z,45,15,4)
  at={c:len(v) for c,v in P.items()};gun(80,z,49 if z==18 else 29,'rail',1.27)
  for c,v in P.items():
   for m in v[at.get(c,0):]:m.apply_transform(tr.transformations.rotation_matrix(1.04 if z>50 else 1.27,[0,1,0],[80,0,z]))
 for z in [-14,119]:
  tile('grey',54,z,92,15,-16,17,6);tile('milk',55,z,84,18,-13,20,6)
 tile('silver',47,145,50,20.5,-11,15,8);disc('slate',67,145,13,10,4);disc('milk',67,145,16,8,5)
 # Second rib: a short narrow transverse beam with empty gravitic clamps, replaced on Dal'yth.
 tile('grey',47,-73,58,83,-16,17,9);tile('milk',56,-72,59,65,-12,21,10,2)
 for z in [-107,-39]:
  tile('silver',46,z,46,21,-14.4,19.4,5);tile('porcelain',47,z,43,14,18.1,22,5)
 tile('seam',112,-74,100,28,-9,10,8);tile('silver',111,-75,99,25,-7,15,6,2);tile('milk',106,-74,68,20,14,19,6)
 disc('slate',67,-74,19,13,6);disc('milk',67,-74,24,11,7);disc('grey',67,-74,30,8,4)
 disc('seam',151,-74,-13.3,19,28.65);disc('milk',151,-74,14,18,7)
 if ion:
  at={c:len(v) for c,v in P.items()};gun(151,-74,21,'ion',1.5)
  for c,v in P.items():
   for m in v[at.get(c,0):]:m.apply_transform(tr.transformations.rotation_matrix(.73,[0,1,0],[151,0,-74]))
 else:
  hook(151,-74,21);disc('glass',151,-74,-17,13,5);disc('cyan',151,-74,-18,8,2)
 # Flared engine cradle, triple vent cowl on each outboard drive.
 pad('grey',Polygon([(17,-223),(57,-228),(67,-209),(88,-201),(103,-190),(103,-143),(64,-138),(21,-126)]),-16,12,2)
 pad('silver',Polygon([(23,-211),(58,-214),(74,-184),(99,-182),(99,-147),(62,-143),(26,-133)]),11,16,2)
 engine(54,-257,5,53,111,50)
 mirror()
 # Smaller than Hero, but the same family of ribbed central conduits.
 tile('seam',0,-16,39,409,-18,16.5,10);tube('slate',0,6,-212,20,411)
 tube('silver',0,6,-187,22,383)
 for z in [-122,-23,128]:tube('milk',0,6,z-9,25,17)
 engine(0,-247,4,46,70,47)
 for z in [-23,128]:
  disc('silver',0,z,26,20,6);disc('ocean',0,z,31,18,6);lathe('glass',0,36,z,[(0,17),(5,15),(9,10),(10,5)])
  for x in [-6,6]:tube('slate',x,39,z+7,3.5,20);tube('cyan',x,39,z+27,2.5,1)
 tile('milk',0,193,36,74,17,34,10,3);disc('seam',0,181,32,19,6);disc('milk',0,181,37,17,7)
 tile('silver',0,182,17,21,43,56,6);tile('glass',0,183,34,23,51,60,8);tile('cyan',0,194,22,2,55,57,1);tile('porcelain',0,182,36,25,59,66,9,2);disc('grey',0,182,65,8,4)
def orca(k):
 # Broad cambered wing: superellipse sections across the beam. Silver belt follows the chine.
 def beam(c,stations,power=.62):
  rings=[];fs=[];n=40
  def curve(a):return np.sign(a)*abs(a)**power
  for i,(x,z,y,w,h) in enumerate(stations):
   rings.extend([[x,y+h*curve(cos(t)),z+w*curve(sin(t))] for t in np.arange(n)*2*pi/n])
   if i:
    for j in range(n):
     a=(i-1)*n+j;b=(i-1)*n+(j+1)%n;fs.extend([[a,b,b+n],[a,b+n,a+n]])
  a=(len(stations)-1)*n
  for j in range(1,n-1):fs.extend([[0,j+1,j],[a,a+j,a+j+1]])
  put(c,tr.Trimesh(rings,fs,process=False))
 def oval(c,x,z,y,w,d,h):
  lathe(c,0,0,0,[(0,w),(.65*h,w),(.86*h,.92*w),(h,.78*w)],False,40)
  P[c][-1].apply_scale([1,1,d/w]);P[c][-1].apply_translation([x,y,z])
 def battery(x,z,y,r=1):
  at={c:len(v) for c,v in P.items()}
  disc('grey',0,0,-1,14,9)
  tile('slate',0,-1,22,22,7,19,5,2)
  for xx in [-6,6]:
   tile('grey',xx,12,8,32,9,17,1.5)
  for c,v in P.items():
   for m in v[at.get(c,0):]:m.apply_scale(r);m.apply_translation([x,y,z])
 if k!='orca4':
  heavy=k=='defender62'
  hull='porcelain';trim='silver';under='slate'
  # Messenger has a crescent cut aft into the shoulders; Defender's shallower bow carries the outer rail houses.
  wing=([(0,169,0,58,24),(48,169,0,56,24),(73,173,0,49,21),(104,180,0,39,17),(134,183,0,34,15),(155,182,0,30,13),(171,178,0,23,11),(181,176,0,13,8),(183,175,0,6,5)] if heavy else [(0,158,0,62,27),(49,155,0,57,26),(77,155,0,47,24),(102,155,0,37,22),(126,152,0,33,20),(146,146,0,31,19),(164,137,0,27,17),(178,127,0,19,14),(183,120,0,8,9)])
  beam(hull,wing[:4]);beam('grey',wing[3:]);beam(under,[(x,z,y,d+1,h*.13) for x,z,y,d,h in wing]);
  if heavy:
   for x in [61,66]:beam('silver',[(x,171,0,54,24),(x+3,171,0,53,24)])
   beam('grey',[(104,180,0,39.6,17.3),(108,180,0,39,17.3)])
   pad('grey',Polygon([(54,119),(100,143),(152,154),(174,167),(170,179),(135,181),(78,173)]),8,19,2)
   tile('porcelain',119,163,54,25,16,21,7)
   tile('slate',108,186,39,44,11,20,10);disc('silver',108,186,19,21,6);battery(108,186,25,1.27)
   tile('grey',74,195,16,27,-28,-9,5);tile('silver',74,211,12,21,-25,-18,3)
  else:
   beam('grey',[(101,155,0,38.2,22.4),(104,155,0,37.5,22.4)])
   for x in [71,78,83]:beam('porcelain',[(x,155,0,51-(x-71)*.48,25.2),(x+(4 if x==71 else 2),155,0,49.7-(x-71)*.48,25.1)])
   ridge=Polygon([(89,124),(126,122),(158,108),(173,107),(180,116),(174,122),(157,122),(146,134),(126,142),(91,145)]).buffer(2.2)
   pad('silver',ridge,6,19.6,2);pad('porcelain',ridge.buffer(-1.8),18.5,21.8,1)
  # Forward underslung paired fittings for the close defence mounts
  tile(under,30,210,22,32,-34,-14,6,2);tile('grey',30,218,18,20,-32,-17,4)
  for x in [26,34]:tube('grey',x,-26,223,3.9,13);tube('silver',x,-26,233,4,5);bore(x,-26,238,3.3)
  # Aft plate wings, squared-off outer ledges, paired drives and fluted intake fenders
  aft=Polygon([(18,-249),(96,-253),(105,-243),(105,-211),(98,-205),(88,-205),(62,-171),(41,-165),(25,-145),(18,-145)]).buffer(3)
  pad(under,aft,-13,7,3);pad(hull,aft.buffer(-2),5,12,2)
  tile('grey',96,-229,18,42,-10,13,4);tile(trim,96,-230,16,38,10,15,4)
  tile('grey',63,-203,52,73,-25,-10,10,3);tile('silver',60,-206,49,69,-27,-22,10,2);tile('black',62,-167,37,5,-22,-14,1)
  engine(61,-275.4,15,56,91,45)
  tile(hull,61,-236,57,71,-2,38.4,8,3)
  tile(hull,61,-179,52,50,4,36,10,5);tile(under,61,-154,37,4,12,27,2)
  if heavy:
   tile('slate',44,-149,26,41,-13,15,4);tile('black',44,-128,21,4,-7,7,1)
   tile('slate',24,-39,6,86,-13,9,2);tile('cyan',27,-39,2,66,-10,-4,1)
  else:
   tile('grey',23,-169,22,61,21,26,5)
   band(23,-169,7,47,26,0,'cyan')
  mirror()
  # central conduits, insulated collar, ribbed service decks
  tile('seam',0,-76,41 if heavy else 50,335,-16,18,11,3)
  for z,d,w in ([(-206,101,69),(-123,61,71),(-53,74,44),(1,31,48),(42,43,63)] if heavy else [(-210,108,72),(-123,63,64),(-69,39,54),(-21,52,55),(35,51,66)]):
   tile(hull,0,z,w,d,-20,22,7,4);tile(under,0,z-d/2+3,w+2,7,-20.6,22.6,2)
  if not heavy:
   tile('cyan',0,-77,56,6,-21,24.5,2)
   tile('silver',0,-181,40,115,22,30,7);tile(hull,0,-181,38,114,29,34,7)
   for z in [-229,-134]:battery(0,z,34,.72)
  else:
   tile('silver',0,-154,58,99,20,31,13,3);oval('slate',0,-143,30,25,33,13);battery(0,-143,43,1.36)
  # rounded nose, central command deck
  tile(under,0,109,115,149,-23,21,18,5);tile(hull,0,112,117,141,-20,26,19,5)
  for c,y,w,d,h in [(under,-26,54,69,13),(hull,-16,58,71,29),(trim,12,56,71,12),('grey',23,52,67,5)]:oval(c,0,160,y,w,d,h)
  tile('silver',0,115,79,157,25,30,16,2)
  tube(hull,0,23,46,30,54);tube('silver' if heavy else 'cyan',0,23,89,31,8)
  if heavy:
   for c,y,w,d,h in [('slate',28,38,67,7),('cyan',34,37,66,5),('porcelain',38,36,64,13),('silver',50,25,45,7),('cyan',56,24,44,3),('slate',58,24,44,9)]:oval(c,0,145 if y<50 else 117,y,w,d,h)
   tube('grey',0,32,68,37,12);tube('silver',0,32,79,36,6)
   # One central gravitic launcher, recessed inside an armoured chin
   tile('grey',0,204,37,63,-39,-12,10,3);tube('seam',0,-26,218,14,23);tube('silver',0,-26,237,13,8);tube('black',0,-26,244,10,2);tube('blue',0,-26,245,6,1.5)
  else:
   for c,y,w,d,h in [('porcelain',28,41,56,10),('glass',37,38,53,6),('drive',41,37,53,10),('grey',50,35,52,6),('porcelain',55,33,50,5)]:oval(c,0,144,y,w,d,h)
   battery(0,161,60,.94)
   # Concentric tracker and sensor aerials
   disc('silver',0,112,59,16,4);disc('grey',0,112,62,14,5);disc('cyan',0,112,66,12,2);disc('porcelain',0,112,67,11,5)
   for x in [-6,6]:lathe('grey',x,71,112,[(0,1.2),(11,.62)],False,10)
   tile('silver',0,208,24,39,-34,-15,7);tube('grey',0,-24,220,10,14);tube('cyan',0,-24,233,6,3)
  return
 half=[(0,163,0,59,27),(48,163,0,56,26),(59,163,0,54,25),(113,162,0,47,22),(142,158,0,41,19),(151,156,0,39,18),(167,152,0,31,16),(177,144,0,21,13),(182,136,0,10,8),(183,132,0,3,4)]
 beam('porcelain',half[:5]);beam('grey',half[4:]);beam('silver',[(x,z,0,d+1.2,2.2) for x,z,y,d,h in half]);
 for x,z,w,h in [(51,163,56.2,26.8),(140,158,42,19.8)]:beam('grey',[(x-1.6,z,0,w,h),(x+1.6,z,0,w-.4,h-.2)])
 # Swept rear ridge along the hammerhead with a single inset service panel and tip fairing.
 ridge=Polygon([(18,102),(63,114),(145,119),(161,128),(163,145),(156,153),(116,151),(48,146),(18,137)]).buffer(3)
 pad('silver',ridge,8,24.5,2);pad('porcelain',ridge.buffer(-1.3),23.7,28,1.7)
 tile('grey',73,177,34,36,19,26,10);battery(73,177,25.9)
 # An articulated lower pod either side of the central ion projector.
 tile('grey',49,198,36,39,-34,-10,9,3);tile('porcelain',49,202,32,37,-36,-13,9,3)
 for u in [-7,7]:
  tube('slate',49+u,-22,211,6,15);tube('silver',49+u,-22,220,5.4,9);bore(49+u,-22,229,5)
 tile('grey',49,222,9,37,-37,-32,2);tile('grey',49,237,6,18,-36,-33,1)
 # Shoulders framing the tiered conning tower.
 beam('silver',[(29,90,19,30,16),(50,98,21,18,15),(75,106,24,13,10)])
 beam('milk',[(33,90,25,27,11),(50,98,27,16,10),(73,106,27,11,8)])
 tile('porcelain',24,-121,18,116,-22,-11,5);tile('grey',24,-123,16,83,-24,-21,5)
 # Two small swept drive planes on the aft end
 fin=Polygon([(28,-250),(61,-258),(79,-254),(83,-245),(77,-226),(63,-218),(49,-194),(29,-187)]).buffer(2)
 pad('grey',fin,-9,7,2);pad('porcelain',fin.buffer(-1.5),5.7,11,2);pad('silver',Polygon([(34,-242),(74,-243),(60,-223),(36,-212)]),9,14,1)
 tube('grey',21,0,-277,16,57,20);tube('grey',21,0,-282,14.5,6);tube('drive',21,0,-283,11,2)
 tile('grey',21,-237,40,67,-18,20,10,3);tile('porcelain',21,-241,37,65,-17,22,11,3)
 mirror()
 # Long, collared centre body and engine cowling
 tile('seam',0,-66,56,354,-17,17,12,4)
 spine('silver',[(-232,35,20,0),(-173,40,23,0),(-60,28,21,0),(-30,26,19,0),(32,29,21,0),(85,36,25,0),(152,35,21,0)])
 for zz,d,w in [(-194,72,84),(-125,59,67),(-65,58,63),(27,82,67),(85,61,89)]:
  tile('porcelain',0,zz,w,d,-19,22,9,4)
  tile('silver',0,zz-d*.5+3,w+1,6,-19.5,24.7,2,1)
 tile('grey',0,-161,57,103,21,28,13,2);tile('porcelain',0,-161,53,100,27,31,10)
 oval('silver',0,-186,30,25,25,5);oval('milk',0,-186,34,22,22,7);battery(0,-186,41,1.01)
 tile('grey',0,-81,32,38,22,27,7);battery(0,-81,27,.8)
 # Tall, rounded forehouse with a continuously illuminated stepped brow
 for c,y,w,d,h in [('slate',-23,46,55,12),('porcelain',-12,48,56,33),('milk',19,42,53,8)]:oval(c,0,178,y,w,d,h)
 for c,y,w,d,h in [('silver',25,41,56,6),('glass',30,39,54,6),('cyan',34,39.2,54,2.4),('porcelain',36,38.7,53,9),('milk',44,29,39,4)]:oval(c,0,145,y,w,d,h)
 for c,y,w,d,h in [('slate',40,27,54,9),('cyan',48,26.4,53,3),('milk',50,26,52,7),('grey',56,20,50,4),('cyan',59,19,48,3),('porcelain',61,19,47,7)]:oval(c,0,109,y,w,d,h)
 # Arch hugging the back of the bridge rather than crossing its windows
 tube('porcelain',0,27,49,41,20)
 for x in [-8,8]:lathe('grey',x,67,117,[(0,1.1),(14,.6)],False,8)
 # One ventral ion muzzle with its own collar, aimed straight ahead
 tile('silver',0,185,34,64,-35,-17,11,3);tube('grey',0,-29,196,11,39,9);tube('grey',0,-29,232,10,7);tube('glass',0,-29,238,8,2);tube('cyan',0,-29,239,5.6,2)
def castellan(k):
 # u279xuf16. Convex outer blades, triangular cutback at leading edge, stepped ailerons.
 wing=Polygon([(181,81),(197,-74),(230,-74),(260,-77),(298,-85),(300,-77),(298,-60),(291,-38),(279,-15),(262,11),(241,37),(214,67),(182,98)])
 plates(wing,7,8)
 root=Polygon([(80,-85),(140,-84),(197,-77),(187,77),(109,131),(81,125)])
 plates(root,14,12)
 pad('seam',Polygon([(101,60),(181,11),(188,35),(104,92)]),11,13,.5)
 pad('milk',Polygon([(104,94),(185,39),(184,76),(110,127)]),11.5,14.5,1.2)
 tile('seam',161,12,25,61,11,15,6);tile('silver',161,13,22,58,14,18,5);gun(161,17,18,'rail',1.27)
 # paired large engine nacelles with black rectangular heat sinks and branching ducts
 engine(67,-125,8,77,107,54)
 tile('seam',67,-91,41,41,34,37,4)
 # Matched forward outriggers, each one gravitic socket, silver identity flashes
 tile('grey',80,43,48,191,-17,16,5,2);tile('milk',80,44,44,192,14,20,4)
 band(80,105,12,60,20,0,'silver')
 tile('black',80,139,36,5,-13,14,2);bore(80,0,142,13);tube('ocean',80,0,143.2,5.7,.45)
 # dorsal rib rows and small glowing sensors hugging the short central bridge
 tile('silver',35,37,44,176,-15,16.5,5);tile('seam',37,24,28,129,16,19,6)
 for x in [30,44]:
  tube('grey',x,19,-30,6,110)
  tube('cyan',x,19,80,4,2)
 for z in [100]:
  disc('grey',38,z,16,10,4);disc('cyan',38,z,19,7,3);disc('drive',38,z,21,3,2)
 mirror()
 tile('silver',0,5,58,230,-16,18,7,3);tile('milk',0,-78,50,54,17,25,5)
 tile('seam',0,29,37,163,17,24,13,3);tile('glass',0,49,35,116,23,30,14);tile('cyan',0,66,33,86,29,33,15);tile('silver',0,61,31,87,32,38,14)
 disc('grey',0,45,37,11,3);disc('drive',0,45,39,8,3);gun(0,83,38,'rail',1.35 if k=='picketTrap' else .9)
def warden(k):
 # swept canard edged with a dark sun badge and collar stripes
 blade=Polygon([(80,-78),(161,-73),(204,-61),(238,-57),(269,-58),(300,-65),(298,-16),(292,-7),(254,19),(204,56),(144,105),(123,122),(114,125),(100,109),(98,55)])
 plates(blade,9,9)
 disc('seam',163,10,8,19,3);disc('black',163,10,10,17,2);disc('silver',163,10,11,13,1.7);disc('seam',163,10,12,10.5,1.5);band(163,8,29,2,13.5,0,'milk');disc('porcelain',163,10,13.5,4,1.8)
 # Outboard panelling, raised ion swivel and stepped dual drives.
 shoulder=Polygon([(73,-101),(177,-74),(186,-33),(113,19),(82,19)]).buffer(2)
 pad('grey',shoulder,7,17,3);pad('milk',shoulder.buffer(-2.5),16,22,2)
 disc('grey',125,-56,21,19,4);disc('silver',125,-56,24,15,4);
 if k=='lytanGuard':disc('slate',125,-56,27.9,12,4);disc('drive',125,-56,31,7,3)
 else:gun(125,-56,27.8,'ion',1.22)
 engine(63,-162,6,76,149,61)
 tile('silver',63,-111,56,84,35,38,6)
 # Semi-cylindrical sponsons carry the forward-only railguns. Dark mouths, silver annular ferrules.
 tile('silver',76,26,55,166,-18,17,7,3);tube('grey',76,8,-57,28,160);tube('milk',76,8,-23,29,108)
 for z in [-33]:tube('slate',76,8,z,29.6,4)
 tube('silver',76,8,86,30,22,28);tube('grey',76,8,107,24,5);tube('black',76,8,111,18,2)
 if k=='lytanGuard':
  tube('seam',76,8,108,14,39,10);tube('grey',76,8,142,13,10);tube('drive',76,8,151,8,4)
 for x in ([] if k=='lytanGuard' else [69,83]):
  tile('seam',x,130,10,44,3,14,2)
 tile('grey',34,23,30,119,16,27,9)
 mirror()
 # One-piece horseshoe nose and inset cockpit, uninterrupted centreline.
 nose=Polygon([(-55,-119),(55,-119),(61,105)]+[(61*cos(t),105+62*sin(t)) for t in np.linspace(0,pi,53)]).buffer(0)
 plates(nose,15,18)
 tile('grey',0,19,58,240,16,24,25,3);tile('porcelain',0,58,50,160,22,29,24,3)
 tile('seam',0,18,30,138,28,34,14);tile('silver',0,28,26,114,32,39,12);tile('glass',0,44,21,61,38,43,10);tile('drive',0,46,6,34,42,44,2)
 tile('milk',0,-89,41,54,21,31,5)
families=[(castellan,.48,'castellan picketTrap'),(warden,.395,'warden5 lytanGuard'),(orca,.278,'orca4 messenger4'),(orca,.417,'defender62'),(merchant,.49,'trader62 trader62Ion2530'),(explorer,.75,'explorer4 borKan257 lytanExplorer'),(hero,.49,'hero4 hero4Mine2530 heroRails257 heroRailsMine257'),(protector,.86,'protector protectorMine2530 ryzonProtector revivalProtector'),(emissary,.74,'emissary emissaryGrav2530 emissaryGravIon2530 emissaryIon2530 emissaryMine2530 emissaryMineIon2530 envoyTrap mantisDive marauderVolley revivalEnvoy'),(custodian,1.32,'custodian revivalCarrier')]
def export(fn,width,k):
 P.clear();fn(k);s=tr.Scene()
 for c,v in P.items():
  if not v:continue
  m=tr.util.concatenate(v);m.remove_unreferenced_vertices();m.visual=tr.visual.TextureVisuals(material=M[c]);s.add_geometry(m,geom_name=c)
 s.apply_scale(width/(340 if fn==merchant else s.extents[0]));path='/workspace/kor'+k+'.glb';s.export(path);print(k,s.extents,flush=True);return path,s.extents
if __name__=='__main__':
 import sys
 data={k:export(fn,w,k) for fn,w,keys in families if len(sys.argv)==1 or fn.__name__ in sys.argv for k in keys.split()}
 def upload(k):return re.search('cdn/value.*?glb',subprocess.check_output(['spawn','upload',data[k][0]],text=True))[0]
 with concurrent.futures.ThreadPoolExecutor(6) as pool:urls=dict(zip(data,pool.map(upload,data)))
 p=Path('game.js');s=p.read_text()
 for k,(file,size) in data.items():
  assert np.all(np.isfinite(size)) and min(size[0],size[2])>size[1]
  if k in ['hero4','explorer4','orca4','messenger4','warden5','picketTrap','castellan'] and not re.search(r'\b'+k+r':\s*\[[.0-9, ]+\]',s):s=s.replace('const SIZES = {','const SIZES = {'+k+':[0,0,0],',1)
  if k in ['castellan','picketTrap','warden5','messenger4','defender62','orca4','trader62','trader62Ion2530','protector','emissary','custodian','hero4','explorer4','borKan257','lytanExplorer','protectorMine2530']:
   s,n=re.subn(r'\b'+k+r':\s*\[[.0-9, ]+\]',k+':['+','.join(str(round(v,6)) for v in size)+']',s);assert n==1
  if k=='castellan':s=re.sub(r'\btauescort:\s*\[[.0-9, ]+\]','tauescort:[0.48,0.05424,0.221]',s)
  Path(k+'.js').write_text("export const schema='bool',local=true,model='"+urls[k]+"'\n")
 if 'custodian' in data:Path('taucustodian.js').write_text("export {model} from './custodian.js'\nexport const schema='bool',local=true\n")
 p.write_text(s)
