# Creator sheet 7035. Craftworld fleet, drawing units, z forward. Curved webs with a
# bowed luff and a separately controlled trailing scallop. Both skins share boundary.
from corsairGlass import *
keys=['wyrm4','wyrmKeel440','voidDragon4','hunt4','hunter430']+[base+suffix for base in ('dragon4','wraith4') for suffix in ('','L253','B253','LB253','G253','LG253')]
for c,v in [('foam','B7F8E6'),('azure','5AD1CD'),('lagoon','34979F'),('frost','DFF7FA'),('blueghost','50789A')]:M[c]=tr.visual.material.PBRMaterial(name=c,baseColorFactor=[*bytes.fromhex(v),255],metallicFactor=.18,roughnessFactor=.34)
def foil(A,B,C,D,cant,curve,scallop,ghost=False,honey=False,shift=0):
 # A mast foot, B mast tip, C trailing tip, D trailing foot. Input (z,y).
 def f(u,v):
  a,b,c,d=[np.array(p) for p in (A,B,C,D)]
  z,y=(1-v)*((1-u)*a+u*d)+v*((1-u)*b+u*c)
  t=4*v*(1-v);z+=t*(scallop*u+curve*(1-u));y+=4*u*(1-u)*v*(4 if B[1]>0 else -4)
  return np.array([shift+cant*abs(y)+np.sign(cant+.0001)*4*t*sin(pi*u),y,z])
 def edge(u,v):return [f(u(i/16),v(i/16)) for i in range(17)]
 shades=['lagoon','azure','azure','foam','frost'] if ghost else ['damson','wine','veil','veil','rose']
 for j in range(5):
  pts=[];faces=[]
  for p in range(5):
   for q in range(19):
    pts.append(f((j+p/4)/5,q/18));i=p*19+q
    if p and q:faces.extend([[i-20,i-1,i],[i,i-19,i-20]])
  v=np.array(pts);n=len(v);fs=faces+[[c+n,b+n,a+n] for a,b,c in faces];m=tr.Trimesh(np.vstack([v+[.24,0,0],v-[.24,0,0]]),fs,process=False)
  if m.face_normals[0,0]<0:m.invert()
  put(shades[j],m)
 for u in [0,1]:bow('sun' if u else 'bone',edge(lambda t:u,lambda t:t),.7 if u else 3,.72 if u else 1)
 for v in [0,1]:
  bow('bone',edge(lambda t:t,lambda t:v),2.4,.9)
  for j in range(1,6):rod('sun',f(j/6-.015,v),f(j/6+.015,v),2.8-j*.18,n=10)
 if honey:
  for i in range(14):
   for j in range(6):
    u=(i+.5)/14;v=(j+.37+.26*(i%2))/6;p=f(u,v);n=np.cross(f(u+.01,v)-p,f(u,v+.01)-p);n/=np.linalg.norm(n);r=min(np.linalg.norm(f(u+.034,v)-p),np.linalg.norm(f(u,v+.075)-p))*.82
    rod('damson' if i%3 else 'wine',p-n*.57,p+n*.57,r,n=6)
 for p in (f(0,0),f(0,1)):
  rod('bone',[0,0,A[0]+7],p,4,2);gem('sun',*p,3,3,4,8)

def drive(z,y,w):
 for c,d,r in [('sea',0,1),('sun',-2,.89),('sable',-2.4,.74),('opal',-3,.57)]:tube(c,0,y,z+d,w*r,4,n=20)
def spire(z,y,scale):bridge(z,y,scale)
def tail(k,ghost):
 if k=='wyrm':
  foil((-19,3),(21,25),(-122,65),(-65,17),.28,-5,9,honey=True)
  foil((-19,-3),(23,-30),(-109,-51),(-66,-18),-.29,-4,6,honey=True)
  for s in S:
   bow('bone',[[0,0,0],[s*5,2*s,-25],[s*7,4*s,-46],[s*5,4*s,-78]],5,1.7)
   bow('sun',[[0,2*s,-4],[s*9,13*s,-16],[s*14,20*s,-34],[s*15,22*s,-63]],2.1,.9)
  pod('bone',0,0,-48,9,4,38);drive(-79,0,5)
 elif k=='void':
  for s in S:
   foil((-49,5),(11,38),(-125,49),(-75,7),s*.84,15,10,shift=s*7)
   foil((-51,1),(13,16),(-96,30),(-68,3),s*1.38,14,5,shift=s*10)
   bow('moss',[[0,1,18],[s*22,4,-11],[s*26,5,-46],[s*16,2,-77]],7,2.8)
  spire(4,13,.9);spire(-16,17,1.05);drive(-74,0,6)
 elif k=='dragon':
  foil((-27,9),(-25,23),(-108,78),(-114,0),.35,12,17,ghost)
  bow('bone',[[0,3,-18],[4,0,-60],[5,-2,-104],[4,-10,-116]],7,1.4)
  bow('sun',[[0,4,-25],[5,5,-76],[5,5,-104]],1.4,.55);drive(-104,1,5);spire(-25,11,.68)
 else:
  hunt=k=='hunt'
  for s in S:
   foil((-57,4*s),(-28,(12 if hunt else 17)*s),(-120,(58 if hunt else 69)*s),(-104,5*s),s*.56,17,16,ghost)
   bow('bone',[[0,0,-23],[s*5,s*4,-62],[s*5.5,s*5,-95],[s*4,0,-108]],5,1)
  if not hunt:spire(-7,10,.63)
  else:pod('moss',0,12,7,12,6,28);pod('pearl',0,15,11,11,4,25)
  drive(-104,0,5)
def sail(key):
 P.clear();k='wyrm' if key.startswith('wyrm') else 'void' if key=='voidDragon4' else 'hunt' if key.startswith('hunt') else 'dragon' if key.startswith('dragon') else 'wraith';ghost='G253' in key;long='L' in key or key=='hunter430';bayfit='B253' in key
 tail(k,ghost);big=k in ('void','wyrm');hunt=k=='hunt';dragon=k=='dragon';w=24 if big else 13 if hunt else 19
 pod('sea',0,0,16,w,11 if not hunt else 7,85);pod('moss',0,-5,26,w*.84,9 if not hunt else 4,66)
 for s in S:
  pod('bone',s*w*.65,1,-11,6,7 if not hunt else 4,29);pod('sun',s*w*.72,3,-16,4,4,20)
 if k=='wyrm':
  rings('bone',[(12,1,14,6,4),(33,1,24,15,7),(67,1,28,13,9),(93,1,21,10,10),(109,1,14,6,7),(115,1,9,3,4)])
  spirit(0,14,49,5);battery(113,-2,8,2.9,1.7)
  for s in S:
   pod('moss',s*24,-5,44,8,7,32)
   for j in [0,1]:pulsar(s*(23+6*j),-5,45,94-6*j,2.1)
  if key=='wyrm4':
   for s in S:
    with at(x=s*14):torps(73,-13,4)
  else:
   for s in S:pulsar(5*s,-13,29,104,3.4)
 elif k=='void':
  prow(18,119,24,16,1,[.18,.48]);battery(95,-3,8,3.5,1.84)
  for s in S:
   pod('moss',s*19,5,48,6,7,29);pulsar(20*s,6,42,103,2.6)
   with at(x=s*10):gate(66,-13,10)
 elif hunt:
  prow(10,111,15,10,0,[.22]);spirit(0,18,6,2.5)
  if long:pulsar(0,-5,41,120,4.1)
  else:battery(94,-4,3,5,2.5)
 else:
  prow(1 if dragon else 13,110,21 if dragon else 17,14,1,[.23,.52]);pod('bone',0,3,-14,12,10,21)
  if long:
   for x in ([-9,0,9] if dragon else [-6,6]):pulsar(x,-4,45,118-abs(x),3.1)
  else:battery(94,-3,6 if dragon else 4,3.2,2.25)
  if ghost:
   battery(61,-14,6 if dragon else 4,3,2.2);pod('opal',0,12,23,5,4,21)
   for c1,c2 in [('ruby','opal'),('moss','blueghost')]:P[c2].extend(P.pop(c1,[]))
  elif bayfit:
   if dragon:
    for s in S:
     with at(x=10*s):gate(52,-13,10)
   else:gate(51,-13,14)
  elif dragon:
   for s in S:
    with at(x=14*s):torps(54,-13,4)
  else:torps(51,-13,4)
 sc=tr.Scene()
 for c,v in P.items():
  if not v:continue
  m=tr.util.concatenate(v);m.visual=tr.visual.TextureVisuals(material=M[c]);sc.add_geometry(m,geom_name=c)
 sc.apply_translation(-sc.bounds.mean(0));sc.apply_scale(dict(wyrm=1.18,void=1.1,hunt=.4,dragon=.89,wraith=.8)[k]/sc.extents[2]);path='/workspace/march'+key+'.glb';sc.export(path)
 return key,sc.extents.round(7).tolist(),path
if __name__=='__main__':
 from blackChoir import install,cf
 with cf.ProcessPoolExecutor(5) as pool:entries=list(pool.map(sail,keys))
 install(entries)
