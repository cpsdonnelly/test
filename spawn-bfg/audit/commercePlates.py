# Demiurg. Elevations d0b81b5f. Centreline along +Z; the bows are left on the page.
from voidFoundry import *
from convoyPlates import side
import hashlib
for c,v in dict(shale='34454E',deep='172730',slab='506874',edge='83969C',oxide='A95426',copper='D68B46',sand='E9B971',lens='4BE2DB').items():
 M[c]=tr.visual.material.PBRMaterial(name=c,baseColorFactor=[*bytes.fromhex(v),255],metallicFactor=.44,roughnessFactor=.39,emissiveFactor=[.08,.73,.67] if c=='lens' else [0.,0.,0.])
S=[-1,1]
def longitudinal(c,pts,y,h,b=1):
 pad(c,Polygon(pts),y,y+h,b)
def shell(c,sections):
 # octagonal stations (z, centre height, half-width, half-height)
 p=[]
 for z,y,w,h in sections:
  for a,b in [(.76,1),(1,.5),(1,-.5),(.76,-1),(-.76,-1),(-1,-.5),(-1,.5),(-.76,1)]:p.append([a*w,y+b*h,z])
 put(c,tr.convex.convex_hull(np.array(p)))
def wheel(x,y,z,r):
 for a in S:
  with at(a*x,y,z,a*pi/2):
   lathe('deep',0,0,0,[(-3,r*.8),(-.8,r),(1,r),(2,r*.87)],True,16)
   for c,i,rr in [('copper',2,.77),('ink',2.6,.63),('edge',3.1,.39),('lens',3.6,.19)]:tube(c,0,0,i,r*rr,.68,n=16)
def engine(x,y,z,r):
 with at(x,y,z,pi):
  lathe('shale',0,0,0,[(-8,r*.9),(-4,r*1.11),(-.8,r),(0,r*.92)],True,12)
  for c,d,t in [('copper',0,.88),('ink',.8,.73),('glass',1.1,.59),('lens',1.38,.38)]:tube(c,0,0,d,r*t,.84 if not d else .38,n=12)
def fin(z,w,h,d,lower=False,short=False):
 with at(0,0,z,flip=lower):
  pts=[(-d*.67,1),(d*.57,1),(d*.46,h*.8),(d*.27,h*.97),(-d*.2,h*.97),(-d*.39,h*.72)]
  side('shale',pts,0,w,1.6)
  for a in S:
   side('slab',[(.46*d,h*.13),(.35*d,h*.81),(-.28*d,h*.82),(-.56*d,h*.13)],a*w*.49,2.6)
   side('oxide',[(-.08*d,h*.13),(-.03*d,h*.72),(-.25*d,h*.74),(-.5*d,h*.13)],a*(w*.5+1.2),1.6)
   side('copper',[(.31*d,h*.17),(.28*d,h*.76),(.18*d,h*.77),(.18*d,h*.15)],a*(w*.5+1.4),1.8)
   for i in range(3):box('deep',a*(w*.5+2),h*(.29+i*.086),.062*d,1.5,1.5,d*.18)
  box('deep',0,h*.864,.04*d,w+4,h*.156,d*.77,2.4)
  box('copper',0,h*.955,.05*d,w+3,h*.06,d*.73,1.2)
  box('edge',0,h*.992,.05*d,w-1,h*.043,d*.58)
  if not short:
   wheel(w*.5+1,h*.847,d*.112,min(d*.225,h*.134))
   box('lens',0,h*.873,d*.426,w*.72,1.5,1.1)
  else:box('lamp',0,h*.89,d*.43,w*.75,.9,1)
def torp(y,z,n):
 # upward cells for all-round launch, in pairs
 box('deep',0,y,z,15,4,n*3.6+3,1.2)
 for a in S:
  for i in range(n//2):
   x=a*3.27;p=z+(i-(n/2-1)*.5)*7.2
   for c,r,h in [('copper',3.1,1.9),('ink',2.28,2.6),('rust',1.27,2.9)]:disc(c,x,p,y+h,r,.8,12)
def battery(n,lances):
 box('deep',0,0,0,11*n+3,9,5)
 for j in range(n):
  x=(j-(n-1)/2)*11
  box('slab',x,0,2,10.45,8,6,1);box('edge',x,3.64,2,8,1.45,5)
  for a in S:
   tube('deep',x+a*2.2,0,4,1.85,4,1.55,10);tube('copper',x+a*2.2,0,7.2,1.65,1,n=10);tube('ink',x+a*2.2,0,8.16,1.14,.2,n=10)
 for j in range(lances):
  x=(j-(lances-1)/2)*11
  box('oxide',x,6.1,-2,9.5,5.3,10,1);tube('shale',x,6,2,2.33,11,1.36,12);tube('copper',x,6,7,2.16,2,n=12);tube('lens',x,6,13,1.08,.39,n=12)
def drill(strong):
 z=97 if strong else 109
 with at(0,0,z):
  lathe('shale',0,0,0,[(-9,6),(-4,8.6),(3,8.6),(9,6),(14,5.3)],True,12)
  tube('copper',0,0,8,6.65,2,6.2,12);tube('ink',0,0,13.8,4.3,1,4,12);tube('lens',0,0,14.77,3,.6,n=12)
  if strong:
   tube('edge',0,0,15,1.77,16,.55,12);tube('lens',0,0,30,.59,4,.29,8)
def prow(strong,cit):
 w=36 if strong else 23
 shell('slab',[(64,0,13,5),(83,0,w,7),(94,0,w*.91,6),(102,0,8,5)])
 for a in S:
  with at(a*(21 if strong else 14),0,94,scale=.89 if strong else .84):battery(3 if strong else 2,0)
  longitudinal('copper',[(a*7,67),(a*(w-3),83),(a*(w-4),91),(a*8,84)],5,2)
 if cit or not strong:
  for a in S:
   with at(0,0,98,flip=a==-1):
    side('slab',[(10,4),(-13,4),(-5,16),(3,17)],0,11);box('copper',0,15,0,12,3,9)
 if cit or strong:drill(strong)
 else:
  shell('oxide',[(92,0,13,9),(106,0,10,8),(115,0,6,4)]);box('deep',0,0,114,11,5,3)
  box('lamp',0,0,115.6,9,1,1)
def stronghold():
 # needle, paired stepped ore holds, high stern bastion above the blade keel
 shell('shale',[(-114,0,16,10),(-83,0,34,12),(12,0,25,8),(92,0,9,5)])
 for a in S:
  longitudinal('slab',[(a*10,80),(a*23,46),(a*37,-26),(a*50,-65),(a*51,-86),(a*18,-108),(a*8,-82)],-5,11,2)
  longitudinal('copper',[(a*10,63),(a*14,52),(a*34,-30),(a*24,-35)],5,2)
  for y in [-1,1]:
   with at(0,0,-3,flip=y<0):
    side('shale',[(-27,4),(25,4),(14,38),(-15,38)],a*7.5,15.2,1.4)
    for j,(w,d) in enumerate([(48,48),(44,44),(40,38),(36,34)]):
     if a<0:continue
     box('oxide' if j==1 else 'slab',0,12+j*7,0,w,7,d,1.4);box('edge' if j!=1 else 'sand',0,15+j*7,0,w+.5,1.8,d+.6)
    if a>0:box('deep',0,38,0,31,3,30);box('copper',0,40,0,27,2,26)
  with at(a*47,-.4,-46,a*pi/2):
   box('shale',0,0,-8,70,10,16,1.7);battery(6,3)
  with at(a*30,13.8,-84,a*pi/2):
   box('slab',0,0,0,40,15,27,3)
   for j in [-12,0,12]:bay(j,0,14,11.4,10)
  engine(a*25,-2,-110,9.5)
  longitudinal('oxide',[(a*10,-31),(a*29,-56),(a*25,-93),(a*10,-80)],8,6)
 engine(0,0,-120,11)
 fin(-80,24,86,47);fin(-70,18,58,27,True,True)
 torp(41,0,6);prow(True,False)
def bastion():
 # Twin separated catwalks run between the bridge and the blunt joined head.
 for lower in [False,True]:
  with at(flip=lower):
   side('shale',[(98,6),(80,14),(-42,26),(-50,6)],0,23,1.5)
   side('slab',[(83,12),(78,16),(-43,29),(-48,19)],0,25,1)
   for a in S:
    side('copper',[(79,12),(74,14),(-42,25),(-39,20)],a*12.5,2)
    for i in range(7):box('deep',a*10,7.5,66-i*14,6,4.6,5)
   side('oxide',[(25,19),(11,28),(5,19)],0,6)
 shell('shale',[(-89,0,30,12),(-59,0,39,21),(-27,0,19,24),(-17,0,12,14)])
 for a in S:
  p=[(a*11,-14),(a*35,-27),(a*39,-72),(a*56,-114),(a*52,-117),(a*26,-97),(a*10,-73)]
  longitudinal('slab',p,-10,19,3)
  longitudinal('oxide',[(a*19,-29),(a*32,-31),(a*36,-71),(a*50,-109),(a*39,-94)],8,3)
  longitudinal('copper',[(a*16,-17),(a*33,-28),(a*31,-37),(a*14,-24)],8,2.6)
  with at(a*39.4,2,-54,a*pi/2):
   box('shale',0,0,-4,35,11,8);battery(3,2)
  with at(a*24,22,-53,a*pi/2):
   box('deep',0,0,0,34,12,17,2)
   for j in [-7,7]:bay(j,0,9,13,9)
  engine(a*19,-4,-92,9)
 fin(-52,20,54,38);fin(-48,16,30,27,True,True)
 torp(28,-21,4);prow(False,False)
def citadel():
 shell('deep',[(-113,0,16,9),(-61,0,24,11),(-37,0,13,6),(91,0,9,5)])
 for a in S:
  beam('edge',(a*8,0,-53),(a*8,0,91),3,8)
  beam('copper',(a*5,4,-53),(a*5,4,91),1.5,8)
  longitudinal('slab',[(a*8,-27),(a*29,-53),(a*34,-95),(a*21,-111),(a*10,-99)],-8,17,2)
  longitudinal('oxide',[(a*15,-47),(a*25,-56),(a*29,-95),(a*15,-88)],8,3)
  with at(a*31,0,-73,a*pi/2):battery(3,0)
  engine(a*14,0,-118,8.5)
  with at(0,0,12,flip=a<0):
   side('slab',[(16,4),(5,17),(-3,17),(-6,4)],0,12);box('copper',0,14,1,13,4,8)
 for z in [-29,30,63]:box('shale',0,0,z,23,14,5,1.1)
 fin(-73,19,56,46);fin(-78,18,50,39,True,True)
 torp(10,-32,4);prow(False,True)
lengths={'strong499':1.1,'bast499':.94,'cit499':.78}
def craft(k):
 P.clear();dict(strong499=stronghold,bast499=bastion,cit499=citadel)[k]();scene=tr.Scene()
 for c,parts in P.items():
  m=tr.util.concatenate(parts);m.remove_unreferenced_vertices();m.unmerge_vertices();m.visual=tr.visual.TextureVisuals(material=M[c]);scene.add_geometry(m,geom_name=c)
 scene.apply_translation(-scene.bounds.mean(axis=0));scene.apply_scale(lengths[k]/scene.extents[2]);path='/workspace/'+k+'.glb';scene.export(path,include_normals=True)
 size=[round(float(v),7) for v in scene.extents];url=re.search('cdn/value.*?glb',subprocess.check_output(['spawn','upload',path],text=True))[0]
 print(k,size,url,flush=True);return url,size
if __name__=='__main__':
 with concurrent.futures.ProcessPoolExecutor(3) as tasks:results=dict(zip(lengths,tasks.map(craft,lengths)))
 p=Path('game.js');s=p.read_text()
 for k,(url,size) in results.items():
  s,n=re.subn(r'\b'+k+r': *\[[0-9.]+, *[0-9.]+, *[0-9.]+\]',k+':'+str(size),s);assert n==1
  if '"'+k+'"' not in s.split('function supportArtSize(k){return ')[1].split(']')[0]:s=s.replace('function supportArtSize(k){return [','function supportArtSize(k){return ["'+k+'",')
 for k,(url,size) in results.items():Path(k+'.js').write_text("export const schema='bool',local=true,model='"+url+"'\n")
 p.write_text(s)
