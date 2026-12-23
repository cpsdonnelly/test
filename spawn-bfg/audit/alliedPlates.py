# Two mercenary miniatures from the creator's 06:47 plates, fitted to XR12.
from commercePlates import *
for k,v in dict(bark='523D38',peat='352F31',walnut='844A31',cinnabar='AD4D33',clay='B0673D',khaki='AB9876',hide='D5BC88',bone='E7DBB8',scale='667465',pine='344947',marine='224355',turquoise='36747E',enamel='F7F1DC',sea='85C7BE').items():M[k]=tr.visual.material.PBRMaterial(name=k,baseColorFactor=[*bytes.fromhex(v),255],metallicFactor=.27,roughnessFactor=.44)
# Arc shaped scales, chamfered at their borders. A dark drum continuous below them.
def scale(c,z,d,r,t,phi,span,b=1):
 vs=[]
 for h,rr,ang in [(0,r-b,span-.016),(b,r,span),(d-b,t,span),(d,t-b,span-.016)]:
  for a in np.linspace(phi-ang/2,phi+ang/2,4):vs.append([rr*cos(a),rr*sin(a),z+h])
 put(c,tr.convex.convex_hull(np.array(vs)))
def barrel(x,y,z):
 lathe('peat',x,y,z,[(-3,4.1),(3,4.2),(5,3.6),(12,2.6)],True,10)
 tube('khaki',x,y,z+9,3.45,3.5,3,10);tube('ink',x,y,z+12.45,2.13,.3,n=10)
def warsphere():
 # Longitudinal split, both half-shells supported by the conduit drum in the gap.
 lathe('peat',0,0,0,[(-25,35),(-17,28),(-9,24),(9,24),(17,28),(25,35)],True,24)
 for z,r,d,c in [(-10,27,20,'walnut'),(-3,28,6,'bark'),(-1,28.3,2,'lamp')]:tube(c,0,0,z,r,d,n=24)
 for i in range(12):
  a=i*pi/6;x=cos(a)*29;y=sin(a)*29
  tube('khaki' if i%3==0 else 'scale',x,y,-21,3.1,42,n=8)
 for sign in [0,pi]:
  with at(turn=sign):
   lathe('peat',0,0,0,[(12,29),(16,52),(22,58),(37,58),(58,51),(74,43),(83,32),(90,18),(92,10)],True,36)
   for z,r,d,c in [(13,39,6,'bark'),(14,47,5,'scale'),(16,57,5,'peat'),(20,60,4,'khaki'),(39,56,3,'walnut'),(46,55,2,'copper'),(61,49,3,'khaki'),(76,40,2,'clay')]:tube(c,0,0,z,r,d,n=36)
   for i in range(24):
    a=i*pi/12
    scale('clay' if i%3==0 else 'scale',20,19,62,60,a,.253)
    scale('hide' if i%3==0 else 'khaki',21,17,62.65,60.65,a,.056,.48)
    scale('walnut' if i%3==0 else 'scale',48,11,56,52,a+.13,.251)
    scale('khaki' if i%3==0 else 'bark',65,10,47,42,a,.249)
    for o in [-.071,.071]:scale('hide' if i%3==0 else 'khaki',26,6,63.1,62.55,a+o,.061,.64)
    if i%2==0:
     x=53*cos(a);y=53*sin(a);tube('bark',x,y,14,4.4,5,n=10);tube('copper',x,y,13.8,2.8,2,n=10)
   for i in range(12):
    a=i*pi/6;scale('clay' if i%2==0 else 'scale',77,9,41,32,a,.49)
    # outward firing battery just outside the cap, plus a second, radial belt
    if i%2==0:barrel(34*cos(a),34*sin(a),82)
    else:tube('khaki',34*cos(a),34*sin(a),81,3,7,2.2,10)
    v=np.array([cos(a),sin(a),0]);p=np.array([0,0,53]);d=v+.26*np.array([0,0,1]);p=p+v*51
    if i%2==1:
     for c,j,h,r in [('peat',0,7,4.3),('khaki',6,4,3.2),('ink',9.8,.4,2.1)]:beam(c,p+d*j,p+d*(j+h),r)
    else:beam('bone',p,p+d*5.4,3.2)
   lathe('scale',0,0,0,[(82,29),(87,28),(91,22),(93,18)],True,16)
   tube('peat',0,0,91,19,4,17,16);tube('clay',0,0,94,15.8,3,14.5,16)
   tube('khaki',0,0,96.7,12,2,11,16);tube('ink',0,0,98.5,8,1,n=16)
   tube('lamp',0,0,99.3,6.8,1,n=16);box('bark',0,0,100.2,18,2,1.2)
def dhow():
 # A flat rounded delta built of three scalloped decks. The broad run of rail sockets lies abeam.
 from shapely.geometry import Polygon
 def form(c,xz,b,t,r=2):pad(c,Polygon(xz+[(-x,z) for x,z in xz[::-1]]).buffer(r,quad_segs=4),b,t,1.45)
 rim=[(5,67),(16,64),(26,53),(38,25),(43,1),(41,-28),(34,-51),(24,-60),(11,-64)]
 def deck(c,sz,h,y,z=0):form(c,[(x*sz,v*sz+z) for x,v in rim],y,y+h)
 deck('deep',.85,9,-13);deck('marine',.96,8,-8);deck('deep',1,8,-3);deck('turquoise',1.014,7,1.6);deck('marine',.89,4.2,7.7);deck('enamel',.87,2.55,10)
 deck('marine',.75,5,11,-2);deck('deep',.58,5,14,4);deck('turquoise',.53,3,18,3)
 for a in S:
  # paired pale shoulder marks, inset ports along each flank
  with at(a*43.45,0,-1,a*pi/2):
   box('enamel',0,4.7,-.6,35,8.2,7.2,1.6)
   for j in [-11,0,11]:tube('deep',j,5.3,2.81,1.64,.6,n=12)
   for j in [-12,0,12]:
    box('deep',j,-2.4,-.7,10.5,5.6,8.6,2)
    for b in [-1,1]:box('slab',j+b*2.4,-2.1,4.1,2.2,4,7,.8)
    box('glass',j,-1.8,4.5,1.35,1.7,5)
  for j,(x,z) in enumerate([(13,63),(24,55),(32,43),(38,29),(39,-27),(35,-40),(29,-51)]):
   with at(a*x,.32,z,a*(.37+j*.245 if j<4 else 1.85+.19*(j-4))):
    box('marine',0,0,0,9,15,8,2.2);box('deep',0,-1,3,6,9,3,1)
    box('edge',0,-2.4,4.5,4.8,3.6,2,1)
  for x,z in [(6,42),(14,39),(20,31),(23,21),(25,10),(24,-1),(21,-13)]:tube('glass',a*x,17.6,z-2,1.32,3,n=10)
  for x,z in [(12,-30),(20,-24),(28,-17)]:disc('sea',a*x,z,13.3,2,1.5,12)
  with at(0,0,0,flip=a<0):
   y=17 if a==1 else 8
   box('marine',0,y,-23,22,10,51,3)
   for i in range(5):
    z=-4-i*9;h=y+9+3.95*i
    side('enamel',[(z+4,y),(z+4,h-2),(z+1,h),(z-3,h+1),(z-4,y)],0,8,.9)
    side('sea',[(z+4,y),(z+4,y+3),(z-4,y+4),(z-4,y)],0,9,.45)
   side('slab',[(-46,y-3),(-46,y+16),(-53,y+10),(-54,y-6)],0,6)
 for z in [20,29]:disc('sea',0,z,20,3.3,2,10)
 box('deep',0,20,14,23,3,6);box('turquoise',0,22,14,21,2.2,6)
 for x in [-6,0,6]:box('glass',x,20,17.1,2.9,1.6,.9)
 # keel counterweight; psychic propulsion, no projecting thruster bells
 box('deep',0,-13,19,20,10,25,3);box('enamel',0,-18,20,14,3.2,17,1.5)
if __name__=='__main__':
 import commercePlates as cp
 # Use the same export convention as the commerce plates.
 data={}
 for key,build,length in [('kroot2530',warsphere,.68),('dhow488',dhow,.45)]:
  if len(sys.argv)>1 and key not in sys.argv:continue
  P.clear();build();scene=tr.Scene()
  for c,parts in P.items():
   m=tr.util.concatenate(parts);m.remove_unreferenced_vertices();m.unmerge_vertices();m.visual=tr.visual.TextureVisuals(material=M[c]);scene.add_geometry(m,geom_name=c)
  scene.apply_translation(-scene.bounds.mean(axis=0));scene.apply_scale(length/scene.extents[2]);path='/workspace/'+key+'.glb';scene.export(path,include_normals=True)
  size=[round(float(v),7) for v in scene.extents];url=re.search('cdn/value.*?glb',subprocess.check_output(['spawn','upload',path],text=True))[0]
  print(key,size,url,flush=True);data[key]=(url,size)
 p=Path('game.js');s=p.read_text()
 for k,(url,size) in data.items():
  s,n=re.subn(r'\b'+k+r': *\[[0-9.]+, *[0-9.]+, *[0-9.]+\]',k+':'+str(size),s);assert n==1
  if '"'+k+'"' not in s.split('function supportArtSize(k){return ')[1].split(']')[0]:s=s.replace('function supportArtSize(k){return [','function supportArtSize(k){return ["'+k+'",')
 for k,(url,size) in data.items():Path(k+'.js').write_text("export const schema='bool',local=true,model='"+url+"'\n")
 p.write_text(s)
