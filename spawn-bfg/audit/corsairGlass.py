# Corsair plates. Coordinates from elevations: z ahead, y vertical, x lateral.
from voidFoundry import *
from math import sqrt
for c,v in dict(bone='F2E5C8',pearl='FFF4DD',moss='10787B',sea='0A4855',sable='112634',aqua='2AA9AA',sun='E5B264',brass='A26C35',wine='77224A',veil='BE3C76',rose='DB638C',damson='551E42',ruby='DA244A',opal='59FFEA').items():
 M[c]=tr.visual.material.PBRMaterial(name=c,baseColorFactor=[*bytes.fromhex(v),255],metallicFactor=.5 if c in ['sun','brass','moss'] else .18,roughnessFactor=.3 if c not in ['veil','wine','rose'] else .44,emissiveFactor=[.1,.79,.68] if c=='opal' else [0.,0.,0.])
S=(-1,1)
def rings(c,rows,n=20):
 # smooth ogive through elliptic stations (z, y, width radius, upper radius, lower radius)
 verts=[];faces=[]
 for j,(z,y,w,h,l) in enumerate(rows):
  for i in range(n):
   a=2*pi*i/n;verts.append([w*cos(a),y+sin(a)*(h if i<=n/2 else l),z]);u=j*n+i;v=j*n+(i+1)%n
   if j:faces.extend([[u-n,v-n,u],[v-n,v,u]])
 for j in (0,len(rows)-1):
  a=j*n
  for i in range(1,n-1):faces.append([a,a+i,a+i+1] if j else [0,i+1,i])
 put(c,tr.Trimesh(verts,faces,process=False))
def gem(c,x,y,z,w,h,d,n=12):
 m=tr.creation.icosphere(subdivisions=1 if n<=8 else 2);m.apply_scale([w,h,d]);m.apply_translation([x,y,z]);put(c,m)
def rod(c,A,B,r,q=None,n=8):
 A=np.array(A);B=np.array(B);mat=tr.geometry.align_vectors([0,0,1],B-A);lathe(c,0,0,0,[(0,r),(np.linalg.norm(B-A),r if q is None else q)],True,n);P[c][-1].apply_transform(mat);P[c][-1].apply_translation(A)
def bow(c,path,r,q=None,n=7):
 if q is None:q=r
 for i,(a,b) in enumerate(zip(path,path[1:])):
  f=(q-r)/(len(path)-1);rod(c,a,b,r+i*f,r+(i+1)*f,n)
# the tip and root of each finger as read on the silhouette; last number: trailing scallop depth
# A membrane is tensioned between each pair of fingers. Each web bows laterally, following the spar rake.
rigs={
'hemlock':[[(-62,-10,-89,-13,16),(-44,-39,-80,-52,23),(-12,-50,-79,-76,0)]],
'nightshade':[[(-65,6,-108,13,19),(-62,33,-117,69,0)],[(-4,-24,-73,-24,20),(-12,-37,-75,-50,19),(-9,-50,-83,-62,19),(-3,-62,-66,-77,15),(7,-75,-62,-93,16),(17,-83,-47,-102,0)]],
'aconite':[[(-59,11,-107,22,17),(-49,38,-114,50,0)],[(-57,1,-102,0,19),(-48,-22,-94,-22,18),(-39,-36,-84,-47,16),(-32,-46,-78,-67,0)]],
'hellebore':[[(-48,10,-96,12,20),(-56,34,-116,47,0)],[(-48,-13,-100,-20,20),(-44,-30,-91,-44,22),(-29,-40,-85,-62,0)]],
'aurora':[[(-34,5,-103,11,20),(-42,23,-92,30,12),(-30,42,-121,52,0)],[(-1,-12,-90,-14,27),(-18,-31,-85,-41,20),(-16,-50,-93,-65,0)]],
'solaris':[[(-50,4,-101,4,23),(-59,21,-119,32,22),(-53,35,-122,44,0)],[(-41,2,-97,2,25),(-27,-22,-93,-30,18),(-27,-37,-83,-48,20),(-24,-48,-99,-75,0)]],
'eclipse':[[(-55,15,-110,17,21),(-50,29,-117,42,0)],[(-49,1,-110,0,32),(-47,-20,-88,-32,23),(-42,-34,-84,-52,20),(-36,-47,-86,-71,0)]],
'shadow':[[(-53,17,-109,18,21),(-58,25,-89,32,12),(-50,34,-115,47,0)],[(-40,-6,-105,-7,39),(-39,-28,-85,-31,23),(-33,-41,-79,-56,22),(-43,-60,-75,-78,0)]],
'supernova':[[(-49,11,-117,23,10),(-51,26,-106,42,10),(-47,39,-104,61,0)],[(-12,-8,-116,-14,11),(-21,-20,-93,-26,8),(-10,-32,-90,-40,0)]],
'voidstalker':[[(-30,9,-88,11,10),(-42,19,-108,24,24),(-36,45,-116,74,0)],[(-25,-10,-84,-12,23),(-17,-28,-70,-35,17),(-15,-41,-76,-54,0)]]}
def blade(k,a,side,lower,wide):
 # cant paired ventral foils outward. dorsal foils are often centre-line fins.
 def xyz(z,y):
  off=abs(y)*(.54 if lower else .42)+3+max(0,-z-37)*(.19 if lower else .12)
  return np.array([side*off,y,z])
 def web(i,u,v):
  z,y,t,b,d=a[i];Z,Y,T,B,_=a[i+1];s=4*v*(1-v)
  f=(1-v)*z+v*Z-(5 if wide else 7)*s;g=t*(1-v)+T*v+d*sqrt(max(0,s))
  p=xyz(f*(1-u)+g*u,((1-u)*y+u*b)*(1-v)+((1-u)*Y+u*B)*v);p[0]+=(side or 1)*sin(u*pi)*s*2.5
  return p
 # solid sculpted leading edge flowing into main keel
 profile=[xyz(z,y) for z,y,_,_,_ in a];stem=profile[0];end=profile[-1];neck=np.array([0.,0.,a[0][0]+10]);bend=np.array([side*6.,end[1]*.48,end[2]+6])
 # Open curved stays, so light passes through the rib roots.
 for j,(p,q) in enumerate(zip(profile,profile[1:])):
  arc=[web(j,0,i/8) for i in range(9)];bow('bone',arc,3.5,3.1)
 root=profile[0];hub=profile[len(a)//2];bend=neck*.54+hub*.46+np.array([0.,0.,6.])
 bow('bone',[neck,bend,hub],6.7,3.2);bow('bone',[neck,root],6,3)
 if len(a)>2:bow('bone',[bend,(bend+end)*.5+np.array([0.,0.,-3.]),end],3.8,2.2)
 bow('sun',[neck+np.array([side*5,0.,0.]),bend+np.array([side*4,0.,0.]),hub+np.array([side*2,0.,0.])],1.45,.91)
 for j,(z,y,t,b,d) in enumerate(a):
  p=profile[j];q=xyz(t,b);r=2.3 if j in (0,len(a)-1) else 1.55
  rod('bone',p,q,r+1,r*.55);rod('sun',p*.27+q*.73,q,r*.86,r*.72);gem('sun',*p,3,3,4,8)
  if not d:continue
  # strips across curved membrane, dark faceted roots, bright tips. two-sided skin
  nu=5;nv=14
  for l in range(nu):
   verts=[];fs=[]
   for h in range(nv+1):
    v=.5-.5*cos(pi*h/nv)
    for u in (l/nu,(l+1)/nu):verts.append(web(j,u,v))
    if h:fs.extend([[2*h-2,2*h-1,2*h],[2*h,2*h-1,2*h+1]])
   V=np.array(verts);N=len(V);faces=fs+[[f[0]+N,f[2]+N,f[1]+N] for f in fs]
   for edge in [list(range(0,N,2)),list(range(N-1,0,-2))]:
    if (edge[0]==0 and l!=0) or (edge[0]!=0 and l!=nu-1):continue
    for t1,t2 in zip(edge,edge[1:]):faces.extend([[t1,t2,t2+N],[t2+N,t1+N,t1]])
   m=tr.Trimesh(np.vstack([V+[.28,0,0],V-[.28,0,0]]),faces,process=False)
   if m.face_normals[0][0]<0:m.invert()
   c=(['damson','wine','wine','wine','veil'] if wide else ['wine','veil','veil','rose','rose'])[l];put(c,m)
  trailing=[web(j,1,.5-.5*cos(pi*h/nv)) for h in range(nv+1)];bow('sun',trailing,.66)
  bow('bone',[web(j,.32-.09*sin(pi*i/8),i/8) for i in range(9)],1.1 if not wide else .66)
  if k=='voidstalker':
   for h in range(1,5):
    for l in range(3 if abs(b-a[j+1][3])>20 else 2):
     v=(l+.52)/(3 if abs(b-a[j+1][3])>20 else 2);u=.23+h*.138+(l%2)*.047;p=web(j,u,v);f=web(j,u+.025,v)-p;g=web(j,u,v+.05)-p;N=np.cross(f,g);N/=np.linalg.norm(N);rod('damson',p-N*.8,p+N*.8,2.2,n=6)
def rig(k):
 a=rigs[k];wide=k in ['aurora','solaris','supernova','voidstalker'];
 for j,f in enumerate(a):
  lower=j or k=='hemlock'
  for side in (S if lower or k in ['voidstalker','aurora','supernova','solaris'] else [0]):blade(k,f,side,lower,wide)
def pod(c,x,y,z,w,h,d):
 with at(x,y,z):rings(c,[(d*t,0,w*r,h*r,h*r*.71) for t,r in [(-1,.04),(-.74,.58),(-.41,.89),(-.1,1),(.29,.91),(.67,.52),(.94,.14),(1,.01)]],14)
def spirit(x,y,z,w):
 pod('sun',x,y,z,w,w*.68,w*1.66);pod('ruby',x,y+.37*w,z,w*.77,w*.53,w*1.31)
def bridge(z,h,size):
 with at(0,h,z,scale=size):
  lathe('moss',0,0,0,[(-7,9),(1,8),(9,5.6),(12,7)],False,16)
  for c,y,r in [('sun',8,9),('sable',10,8.5),('opal',11,8.6),('sea',12,9)]:pod(c,0,y,0,r,1.65,14)
  pod('bone',0,13,0,9.6,5.5,15);spirit(0,17,-1,2.7)
  for s in S:rod('sun',[s*4,16,-5],[s*4.6,24,-8],.98,.16)
def prow(start,end,w,h,base,spots):
 # Low flared lip under an arched shell. Bottom nearly flat as on the plates.
 line=[(0,.72,.48),(.075,.93,.89),(.22,1,1),(.41,.91,.86),(.6,.73,.63),(.79,.41,.36),(.96,.09,.089),(1,.014,.012)]
 for c,dy,s,r in [('sea',-1.7,.995,.18),('sun',-.49,1.018,.1),('bone',0,1,1)]:
  rings(c,[(start+t*(end-start),base+dy*(1-t),w*b,h*l*r,1.3*l) for t,b,l in line],28)
 for t in spots:
  l=np.interp(t,*zip(*[(a,b) for a,_,b in line]));spirit(0,base+h*l-.55,start+(end-start)*t,w*(.212 if t<.5 else .15))
 for s in S:
  for t in [.28,.51]:
   b=np.interp(t,*zip(*[(a,b) for a,b,_ in line]));l=np.interp(t,*zip(*[(a,b) for a,_,b in line]));pod('moss',s*w*b*.69,base+h*l*.645,start+t*(end-start),w*.136,h*.128,w*.38)
def pulsar(x,y,start,end,r=3):
 d=end-start
 with at(x,y,start):
  lathe('sea',0,0,0,[(0,r*1.5),(.22*d,r*1.21),(.4*d,r*.78),(.85*d,r*.51),(d,r*.45)],True,12)
  for j in range(5):tube('sun' if j in (0,4) else 'bone',0,0,d*(.31+j*.096),r*(1.42-.138*j),.039*d,n=12)
  lathe('moss',0,0,0,[(.79*d,r*.65),(.87*d,r*1.02),(.93*d,r*.95),(.97*d,r*.54)],True,12);tube('opal',0,0,.97*d,r*.48,.04*d,n=12)
def torps(z,y,n):
 pod('moss',0,y,z-20,n*3.36+2,6,19)
 tile('sea',0,z-5,n*6.3+2,11,y-3.84,y+3.84,2)
 for j in range(n):
  x=(j-.5*(n-1))*6.15
  for c,r,d in [('sun',2.92,0),('sable',2.31,.32),('brass',1.23,.44)]:tube(c,x,y,z+d,r,.71,n=12)
def gate(z,y,w):
 pod('moss',0,y,z-18,w+2,6.7,17)
 tile('sun',0,z-5,w*2,12,y-4.2,y+4.2,1.3);box('sable',0,y,z+1,w*2-2,6.6,1.5)
 box('opal',0,y-2.55,z+1.78,2*w-4,.67,.45)
 if w>9:box('bone',0,y,z+1.9,1.6,7,1.5)
def battery(z,y,n,off,r=2):
 for j in range(n):
  x=0 if n%2 and j==n-1 else (1 if j%2 else -1)*(off+(j//2)*r*2.63);t=z-4*(j//2) if x else z+4
  pod('moss',x,y,t-8,r*1.45,r*1.65,14);tube('sea',x,y,t-9,r,12,r*.83,10);tube('sun',x,y,t+1,r,2.4,n=10);tube('sable',x,y,t+3.3,r*.67,.4,n=10)
def make(k,refit):
 rig(k);big=k in ['supernova','voidstalker'];l=k in ['solaris','aurora'];small=k in ['hemlock','nightshade','aconite','hellebore'];h=k=='hemlock';n=k=='nightshade';b=k=='hellebore';e=k=='eclipse';v=k=='voidstalker';s=k=='supernova'
 # place each keel by the individual stern and brow stations
 stern,fore,r,top={ 'hemlock':(-81,11,14,11),'hellebore':(-101,44,15,11),'aconite':(-69,51,17,13),'nightshade':(-88,50,19,14),'solaris':(-52,81,15,10),'aurora':(-46,73,16,11),'eclipse':(-79,83,14,9),'shadow':(-65,78,16,12),'supernova':(-70,97,22,13),'voidstalker':(-44,87,25,16)}[k]
 rings('sea',[(stern,0,r*.34,5,4),(stern+14,0,r*.86,top*.8,top*.7),(-21,0,r,top,top),(6,0,r,top,top),(fore-5,1,r*.43,4,4),(fore,1,1,1,1)])
 pod('moss',0,-top*.55,(fore+stern)*.5,r*.85,top*.86,(fore-stern)*.47)
 for a in S:
  x=a*r*.86
  pod('bone',x,-2,-21,r*.24,top*.54,abs(stern+21)*.79);pod('sun',x*1.21,-1,-19,r*.064,top*.1,abs(stern+21)*.57)
  if not s:
   for i in range(5 if small else 4):
    z=-36+6*i;rod('moss',[x*.99,top*.51,z],[x*1.14,-top*.44,z-2],1.33,1.18)
  pod('sea',x*.68,-3,stern+13,5,5,21);tube('sun',x*.68,-3,stern-4,3.7,6,4.3,12);tube('opal',x*.68,-3,stern-4.5,2.9,1,n=12)
  if n or k=='aurora':
   z=-5 if n else -1;y=-22 if n else -12;rod('bone',[a*7,-6,z+12],[a*14,y,z],6,4);pod('moss',a*14,y,z-8,4,6,23)
 if not (s or v):bridge(-30 if small else -17,top-1,.83 if not n else 1.15)
 if h:
  prow(-28,39,15,12,5,[.21,.56]);pulsar(0,-6,-17,105,3.9);pod('bone',0,-7,-37,7,6,39)
  for a in S:rod('bone',[a*10,6,-32],[a*19,9,-122],5,1.05)
 elif b:
  prow(-14,74,19,14,4,[.32,.61]);pulsar(0,0,14,113,3.45);battery(45,1,2,10,2.5)
  if refit:torps(17,-13,2)
  else:gate(17,-13,8)
 elif n:
  prow(-8,105,21,19,2,[.16,.44,.69]);torps(41,-19,2);battery(65,-3,1,0,3.1);pod('bone',0,-15,-8,13,5,51)
 elif k=='aconite':
  prow(-10,113,24,19,1,[.12,.36,.62]);battery(52,-4,5,4,2.62);pod('moss',0,-8,17,10,5,38)
 elif l:
  prow(13,111,18,11,0,[.24,.61]);pod('bone',0,6,12,12,7,26)
  if k=='aurora':
   torps(82,-11,4)
   for a in S:pod('moss',a*10,9,40,5,6,21);pulsar(a*10,10,43,82,2.55)
  else:
   battery(79,-5,6,3.1,2.13);pod('sea',0,13,31,6,3,11);pod('opal',0,15,31,4,1.53,7)
 elif e:
  prow(-9,109,20,12,1,[.16,.49]);gate(36,-11,13)
  for a in S:pod('moss',a*10,11,7,5,5,19);pulsar(a*10,12,9,55,2.41)
 elif k=='shadow':
  prow(-15,114,24,16,0,[.14,.38,.65]);battery(60,-4,6,5.4,2.6);torps(77,-13,4)
 elif s:
  prow(1,116,26,18,1,[]);pod('bone',0,10,-10,15,7,38);pod('moss',0,14,-5,10,6,25);spirit(0,19,-4,4)
  for x in [-10,0,10]:pulsar(x,0,55,112-abs(x),2.36)
  for a in S:pulsar(a*5.5,-11,25,93,3.1)
 elif v:
  bridge(-22,15,.96);gate(65,0,13);torps(67,-12,4)
  for a in S:
   for u in S:
    with at(a*12,10*u,0):
     rings('bone',[(1,0,9,5,6),(24,0,13,9,9),(54,0,10,8,6),(81,0,7,5,4),(108,0,.5,.5,.5)])
     if u>0:spirit(0,8,44,3)
   pod('moss',a*24,14,22,7,7,26);pulsar(a*25,15,28,100,3.25)
   pod('sea',a*16,-16,25,10,7,24);battery(53,-19,2,16,2.9) if a==1 else None
lengths=dict(hemlock=.40,nightshade=.40,hellebore=.44,tube446=.44,aconite=.44,solaris=.66,aurora=.66,shadow=.82,eclipse=.82,supernova=.92,voidstalker=1.12)
def export(k):
 P.clear();make('hellebore' if k=='tube446' else k,k=='tube446');scene=tr.Scene()
 for c,parts in P.items():
  m=tr.util.concatenate(parts);m.remove_unreferenced_vertices();m.visual=tr.visual.TextureVisuals(material=M[c]);scene.add_geometry(m,geom_name=c)
 scene.apply_translation(-scene.bounds.mean(axis=0));scene.apply_scale(lengths[k]/scene.extents[2]);path='/workspace/'+k+'.glb';scene.export(path,include_normals=True)
 size=[round(float(v),7) for v in scene.extents];url=re.search('cdn/value.*?glb',subprocess.check_output(['spawn','upload',path],text=True))[0]
 print(k,size,url,flush=True);return (url,size)
if __name__=='__main__':
 from concurrent.futures import ProcessPoolExecutor
 keys=sys.argv[1:] or list(lengths)
 with ProcessPoolExecutor(4) as pool:data=dict(zip(keys,pool.map(export,keys)))
 p=Path('game.js');txt=p.read_text()
 for k,(url,size) in data.items():
  txt,n=re.subn(r'\b'+k+r': *\[[0-9.]+, *[0-9.]+, *[0-9.]+\]',k+':'+str(size),txt);assert n==1,(k,n)
  if '"'+k+'"' not in txt.split('function supportArtSize(k){return ')[1].split(']')[0]:txt=txt.replace('function supportArtSize(k){return [','function supportArtSize(k){return ["'+k+'",')
 for k,(url,size) in data.items():Path(k+'.js').write_text("export const schema='bool',local=true,model='"+url+"'\n")
 p.write_text(txt)
