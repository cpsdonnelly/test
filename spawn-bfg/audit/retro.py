from pathlib import Path
import math,struct,json,subprocess,re,concurrent.futures
from math import sin,cos,pi
names='lunar lunarNova244 gothic dictator dominator tyrant tyrantNova244 mercury mercuryFish257 arm396 arm396Nova244 overlord cardinal dominion mars avenger396 avenger396Fish280 vengeance396 vengeance396Fish280 exorcist396 exorcist396Fish280'.split()
base={'lunar': 'cdn/value.b67661698d6d1d171240cadbde0db23d3a07878fda36076656c54097f2be5ef5.glb', 'lunarNova244': 'cdn/value.6d85c34daf1a3b80734c5991d6698c150f9e21da29209c96467f1c7eda2c5bf2.glb', 'gothic': 'cdn/value.98273a60941771c1ec3f24872fa4fc97c7df41e08709aabeb1b93c7a637f5b6f.glb', 'dictator': 'cdn/value.5a1483c7a88707f24d3ee168cee4a2c0d5b23e811cd669aa12fe6fec90ca3289.glb', 'dominator': 'cdn/value.4e3998316cb7164132e64af356d13cb8efd5426474d50f76535484d5305fec5e.glb', 'tyrant': 'cdn/value.b8c158a8c213ad11e04285fc53864fac1fb84e1d5bdda1bed6b092d065965ea0.glb', 'tyrantNova244': 'cdn/value.5ad6f9570a99a1d2858e0ec05730c5e5dc7a740eaff5243a7fcc5cff5370b08d.glb', 'mercury': 'cdn/value.cc748fad58221ea0f20c8bd15cf39ff9faf3510dab06c8adc331737a99006527.glb', 'mercuryFish257': 'cdn/value.ff0330dc1327f2d6382cc78d96932ab0e87e80f92de1336bd76736b8d1c75b8f.glb', 'arm396': 'cdn/value.fcd3b61fede5ee4754c3a8af532454ce5056baf0f5bcb700ca903bb91450494d.glb', 'arm396Nova244': 'cdn/value.4db59f8d4d13804ae0e5180596783ff88ed99d03f38dd663bc21fa7d69c24466.glb', 'overlord': 'cdn/value.4b450f2eaed4c1e0ce1056ba3de32d572b51743e65a4886b726c4e76302a1a89.glb', 'cardinal': 'cdn/value.2158726b5e10857ec2d12f4c35782f51603cc294ccaa45e787897b926e4f6d39.glb', 'dominion': 'cdn/value.d70c6ac19c841b5ef9f407ae6b91fedbe023d48e88aba1f5b412b351c4556b12.glb', 'mars': 'cdn/value.e5d3b0c95d323150cc78aec2435975f4ecbfa7e05053b9bb292eab85d3904bde.glb', 'avenger396': 'cdn/value.63caa69b322e697dcc98b4ab7d9049be71aa2ee0164885245f37521a85ba7729.glb', 'avenger396Fish280': 'cdn/value.53e9aa485bb28d2b361cec799a46c87d6a9db48af5ca598d2a05fd43a03d2c04.glb', 'vengeance396': 'cdn/value.a10c928939f13d359a96b75d48a42a5d559be4b255ca72ab9e9448506d717506.glb', 'vengeance396Fish280': 'cdn/value.d87e14d0e360beedc3e017d5fba76ad8bbc29743377183b48e38c4eb9dadcb2a.glb', 'exorcist396': 'cdn/value.07c5386436237aff4d6e316402f8b6cf5f87f535ce07fab98d59a74134d28f0f.glb', 'exorcist396Fish280': 'cdn/value.f202e6bff664002cc56c6aa7cc911c4ca288e17176c0da6e3f6cce89151a04b9.glb'}
def work(k):
 f=Path(k+'.js');url=re.search('cdn/value.*?glb',f.read_text())[0];raw=Path('/tmp/retro-'+k+'.glb')
 if not raw.exists():subprocess.run(['spawn','fetch','/'+base[k],str(raw)],check=True,stdout=subprocess.DEVNULL)
 data=raw.read_bytes();n=struct.unpack_from('<I',data,12)[0];doc=json.loads(data[20:20+n]);buf=bytearray(data[28+n:]);grand='396' in k and not k.startswith('arm');off=.32 if grand else 0;v={}
 import numpy as np
 def array(i):
  ac=doc['accessors'][i];bv=doc['bufferViews'][ac['bufferView']];start=bv.get('byteOffset',0)+ac.get('byteOffset',0)
  return np.frombuffer(buf,dtype={5123:'<u2',5125:'<u4',5126:'<f4'}[ac['componentType']],offset=start,count=ac['count']*(3 if ac['type']=='VEC3' else 1)).reshape(-1,3)
 prim=next(p for p in doc['meshes'][0]['primitives'] if doc['materials'][p['material']]['name']=='midnight')
 verts=array(prim['attributes']['POSITION']);indices=array(prim['indices']);x,h,z=verts.T
 panel=np.zeros(len(x),bool)
 for side in [-1,1]:
  for j in range(5):
   tag=(abs(x*side-(1.2753 if grand else 1.0202))<(.071 if grand else .0565)) & (abs(h-(.119 if grand else .0992))<(.405 if grand else .342)) & (abs(z+6.9591+.2784*j)<(.151 if grand else .136))
   tag&=abs(z+6.9591+.2784*j-(h-(.119 if grand else .0992))*(.18 if grand else .21))<.09
   faces=tag[indices].all(1);assert faces.sum()==44,(k,j,faces.sum());panel|=tag
 drop=panel[indices].all(1);assert drop.sum()==440
 keep=indices[~drop];indices[:len(keep)]=keep;ia=doc['accessors'][prim['indices']];ia.update(count=keep.size,min=[int(keep.min())],max=[int(keep.max())]);del indices,verts,x,h,z
 def face(c,*ps):
  ps=[(x,y,z-3.23) for x,y,z in ps]
  for i in range(1,len(ps)-1):v.setdefault(c,[]).extend([ps[0],ps[i],ps[i+1]])
 def tube(c,rings):
  for a,b in zip(rings,rings[1:]):
   for i in range(len(a)):face(c,a[i-1],a[i],b[i],b[i-1])
 if grand:
  count=0
  for prim in doc['meshes'][0]['primitives']:
   if doc['materials'][prim['material']]['name']!='iron':continue
   ac=doc['accessors'][prim['attributes']['POSITION']];bv=doc['bufferViews'][ac['bufferView']];start=bv.get('byteOffset',0)+ac.get('byteOffset',0)
   for j in range(ac['count']):
    loc=start+j*bv.get('byteStride',12);x,y,z=struct.unpack_from('<3f',buf,loc)
    if 1.12<abs(x)<1.45 and -6.36<z<-4.28 and -1.79<y<-.74:
     count+=1;struct.pack_into('<f',buf,loc+4,-1.493+(y+.75)*.52)
   ac['min'][1]=-2.027113
  assert count>400,count
  for sign in [-1,1]:
   for j in range(4):
    def stem(c,profile):
     tube(c,[[(sign*1.17075+r*cos(i*pi/12),h,-4.4772-j*.5616+3.23+r*sin(i*pi/12)) for i in range(24)] for h,r in profile])
    stem('midnight',[(-.805,.14),(-.91,.178),(-1.395,.178),(-1.457,.197),(-1.51,.195),(-1.51,0)])
    stem('brass',[(-1.43,.194),(-1.455,.201),(-1.48,.201)])
  cut={c:len(t) for c,t in v.items()}
 doc['materials'].append(dict(name='cold',doubleSided=True,pbrMetallicRoughness=dict(baseColorFactor=[.001,.001,.001,1],roughnessFactor=1,metallicFactor=0)))
 for s in [-1,1]:
  y=.216 if grand else .2624024
  def foil(c,stations):
   rr=[]
   for x,z,d,h in stations:
    rr.append([(s*x,y+u*h,z+w*d) for u,w in [(0,1),(.77,.94),(1,.68),(1,-.55),(.58,-1),(-.58,-1),(-1,-.55),(-1,.68),(-.77,.94)]])
   tube(c,rr);face(c,*rr[-1]);face(c,*rr[0][::-1])
  foil('midnight',[(.72,-5.22,1.18,.29),(1.28+off,-5.26,1.11,.235),(2.40+off,-5.72,.63,.143),(2.56+off,-5.8,.49,.11)])
  def barrel(c,*zr):tube(c,[[(s*(2.24+off+r*cos(i*pi/12)),y+r*sin(i*pi/12),z) for i in range(24)] for z,r in zr])
  barrel('midnight',(-6.43,0),(-6.42,.135),(-5.72,.29),(-5.16,.29),(-4.91,.237),(-4.53,.225))
  barrel('brass',(-5.12,.29),(-5.04,.275));barrel('iron',(-4.75,.237),(-4.41,.235));barrel('iron',(-4.48,.244),(-4.385,.244),(-4.36,.218),(-4.36,.174));barrel('cold',(-4.359,.175),(-4.515,.125),(-4.515,0))
  barrel('brass',(-6.21,.197),(-6.14,.212))
  if s==1:cut={c:len(t) for c,t in v.items()}
 for c,t in v.items():
  mat=next(i for i,a in enumerate(doc['materials']) if a['name']==c);i=len(doc['accessors']);a=t[:cut[c]]+t[cut[c]:][::-1];by=b''.join(struct.pack('<3f',*p) for p in a);doc['bufferViews'].append(dict(buffer=0,byteOffset=len(buf),byteLength=len(by),target=34962));buf.extend(by);doc['accessors'].append(dict(bufferView=len(doc['bufferViews'])-1,componentType=5126,count=len(a),type='VEC3',min=list(map(min,zip(*a))),max=list(map(max,zip(*a)))));doc['meshes'][0]['primitives'].append(dict(attributes={'POSITION':i},material=mat,mode=4))
 doc['buffers'][0]['byteLength']=len(buf);j=json.dumps(doc,separators=(',',':')).encode();j+=b' '*(-len(j)%4);out=Path('/workspace/retro'+k+'.glb');out.write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(j)+len(buf),len(j),b'JSON')+j+struct.pack('<I4s',len(buf),b'BIN\0')+buf);u=subprocess.check_output(['spawn','upload',str(out)],text=True);return k,url,re.search('cdn/value.*?glb',u)[0],2*(2.56+off)
with concurrent.futures.ThreadPoolExecutor(4) as pool:results=list(pool.map(work,names[15:] if "--grand" in __import__("sys").argv else names))
p=Path('game.js');s=p.read_text()
for k,url,u,w in results:
 f=Path(k+'.js');f.write_text(f.read_text().replace(url,u));s,n=re.subn(r'\b'+k+r':\s*\[[.0-9]+,',k+':['+str(round(w*.419/5.94795,5))+',',s);print(k,n)
p.write_text(s)
