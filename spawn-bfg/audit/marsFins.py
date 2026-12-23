# Additive pass on finished Navy hulls, after speed drives and Cardinal bow.
from pathlib import Path
import numpy as np, struct,json,re,hashlib,subprocess,concurrent.futures
from math import sin,cos,pi
keys='lunar lunarNova244 gothic dictator dominator tyrant tyrantNova244 mercury mercuryFish257 arm396 arm396Nova244 overlord cardinal dominion mars'.split()
def old(k):return Path('/workspace/'+('needleCardinal' if k=='cardinal' else 'speed'+k)+'.glb')
def out(k):return Path('/workspace/ventral'+k+'.glb')
def sha(f):return hashlib.sha256(f.read_bytes()).hexdigest()
# Work in drawing space: fore station, drop, lateral offset. Mirrored tapered cheeks
# leave the four bells to either side and meet the belly longitudinal itself.
parts={}
def loft(c,rings):
 import trimesh as tr
 n=len(rings[0]);fs=[]
 for a in range(0,(len(rings)-1)*n,n):
  for i in range(n):
   j=(i+1)%n;fs.extend([(a+i,a+j,a+n+j),(a+n+j,a+n+i,a+i)])
 b=(len(rings)-1)*n
 for i in range(1,n-1):fs.extend([(0,i+1,i),(b,b+i,b+i+1)])
 m=tr.Trimesh(vertices=np.array(rings).reshape(-1,3),faces=fs,process=False)
 if m.volume<0:m.invert()
 assert m.is_volume
 for q in [m.triangles,m.triangles[:,::-1,:]*[-1,1,1]]:parts.setdefault(c,[]).extend(q.reshape(-1,3))
def xyz(z,d,u):return [.383+.125*(d-.6)+u,-d,z]
def plate(c,outline,u,v,b):
 center=np.mean(outline,axis=0)
 loft(c,[[xyz(z,d,h) for z,d in center+(np.array(outline)-center)*r] for h,r in [(u,1-b),(u+.022,1),(v-.022,1),(v,1-b)]])
def rod(c,z,d,a,e,r,t,u=0):
 l=np.hypot(e-d,a-z);loft(c,[[xyz(Z+R*(e-d)/l*cos(i*pi/12),D-R*(a-z)/l*cos(i*pi/12),u+R*sin(i*pi/12)) for i in range(24)] for Z,D,R in [(z,d,r),(a,e,t)]])
def fins():
 parts.clear()
 plate('midnight',[(-7.84,.58),(-4.81,.58),(-5.1,1.29),(-5.69,1.65),(-5.69,2.72),(-6.48,2.72)],-.174,.174,.046)
 plate('iron',[(-7.77,.67),(-4.8,.67),(-5.03,1.08),(-7.50,1.08)],-.217,.217,.08)
 plate('brass',[(-7.42,1.1),(-7.29,1.1),(-6.39,2.56),(-6.49,2.56)],.15,.207,.025)
 plate('iron',[(-7.1,1.16),(-5.21,1.16),(-5.9,1.62),(-6.8,1.62)],.155,.22,.097)
 for z in [-6.83,-6.56,-6.29]:plate('midnight',[(z,1.21),(z+.131,1.21),(z+.131,1.51),(z,1.51)],.19,.247,.08)
 shield=[(-6.76,1.84),(-6.41,1.61),(-6.02,1.61),(-5.62,1.95),(-5.62,2.41),(-6.43,2.41)]
 plate('iron',shield,.152,.247,.07)
 for c,s,u in [('brass',.84,.22),('midnight',.68,.254),('iron',.4,.284)]:
  plate(c,[( -6.17+(z+6.17)*s,2.04+(d-2.04)*s) for z,d in shield],u,u+.055,.08)
 plate('midnight',[(-6.33,2.56),(-5.54,2.56),(-5.57,2.9),(-6.24,2.9)],-.151,.151,.09)
 rod('iron',-6.39,2.71,-5.47,2.71,.121,.119);rod('brass',-5.68,2.71,-5.59,2.71,.132,.132)
 rod('iron',-5.74,2.76,-5.74,3.13,.108,.073);rod('brass',-5.74,3.11,-5.74,3.24,.074,.025)
 rod('iron',-5.81,2.33,-5.24,2.33,.081,.059);rod('brass',-5.29,2.33,-4.91,2.33,.052,.018)
 rod('iron',-6.83,1.87,-7.17,2.08,.086,.066);rod('brass',-7.11,2.04,-7.18,2.09,.091,.088)
 for z in [-5.58,-5.91,-6.24,-6.57,-6.9]:rod('brass',z,.86,z,1.05,.036,.035,.217)
def make(k):
 data=old(k).read_bytes();n=struct.unpack_from('<I',data,12)[0];doc=json.loads(data[20:20+n]);buf=bytearray(data[28+n:]);mesh=doc['meshes'][0]
 for c,xyzs in parts.items():
  arr=np.array(xyzs,dtype='<f4');mat=next(i for i,m in enumerate(doc['materials']) if m['name']==c);j=len(doc['accessors']);doc['accessors'].append(dict(bufferView=len(doc['bufferViews']),componentType=5126,count=len(arr),type='VEC3',min=arr.min(0).tolist(),max=arr.max(0).tolist()));doc['bufferViews'].append(dict(buffer=0,byteOffset=len(buf),byteLength=arr.nbytes,target=34962));buf.extend(arr.tobytes());mesh['primitives'].append(dict(attributes={'POSITION':j},material=mat,mode=4))
 doc['buffers'][0]['byteLength']=len(buf);j=json.dumps(doc,separators=(',',':')).encode();j+=b' '*(-len(j)%4);out(k).write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(j)+len(buf),len(j),b'JSON')+j+struct.pack('<I4s',len(buf),b'BIN\0')+buf)
def upload(k):
 p=Path(k+'.js');s=p.read_text();assert sha(old(k)) in s,k
 link=subprocess.check_output(['spawn','upload',str(out(k))],text=True);assert sha(out(k)) in link
 return p,s.replace(sha(old(k)),sha(out(k)))
if __name__=='__main__':
 fins();p=Path('game.js');g=p.read_text();a=g.index('const SIZES = {');s=g[a:]
 for k in keys:
  make(k);height=7.707*(.4246/6.027 if k=='cardinal' else .419/5.94795)
  s,n=re.subn(r'(\b'+k+r':\s*\[[.0-9]+,\s*)[.0-9]+,',lambda m:m[1]+str(round(height,7))+',',s);assert n==1,k
 g=g[:a]+s;g=g.replace('function supportArtSize(k){return [','function supportArtSize(k){return '+json.dumps(keys)[:-1]+',')
 with concurrent.futures.ThreadPoolExecutor(5) as pool:batch=list(pool.map(upload,keys))
 for f,src in batch:f.write_text(src)
 p.write_text(g)
