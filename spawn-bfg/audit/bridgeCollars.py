import numpy as np,struct,json,concurrent.futures,re,subprocess
from pathlib import Path
def work(f):
 k=f.stem[5:];b=Path("/workspace/bores"+k+".glb");data=(b if b.exists() else f).read_bytes();n=struct.unpack_from('<I',data,12)[0];doc=json.loads(data[20:20+n]);buf=bytearray(data[28+n:]);k=f.stem[5:]
 def arr(i):
  a=doc['accessors'][i];b=doc['bufferViews'][a['bufferView']];return np.frombuffer(buf,dtype={5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']],offset=b.get('byteOffset',0)+a.get('byteOffset',0),count=a['count']*(3 if a['type']=='VEC3' else 1)).reshape(-1,3)
 prim=[p for mesh in doc['meshes'] for p in mesh['primitives']];nav=next(i for i,m in enumerate(doc['materials']) if m['name']=='midnight');seen=set()
 for p in list(prim):
  c=doc['materials'][p['material']]['name']
  if c not in ('lantern','brass') or 'indices' not in p:continue
  idx=arr(p['indices']);pos=arr(p['attributes']['POSITION']);x,y,z=pos.T
  tags=(z<-5.04)&(z>-6.56)&(y>(3.15 if c=='lantern' else 3.04))&(y<3.31)
  cut=tags[idx].all(1)
  if not cut.any():continue
  seen.add(c);keep=idx[~cut];replace=idx[cut].copy();idx[:len(keep)]=keep;doc['accessors'][p['indices']]['count']=keep.size
  buf=buf+bytearray((-len(buf))%4)
  a=replace.tobytes();doc['bufferViews'].append(dict(buffer=0,byteOffset=len(buf),byteLength=len(a),target=34963));buf=buf+bytearray(a);doc['accessors'].append(dict(bufferView=len(doc['bufferViews'])-1,componentType=doc['accessors'][p['indices']]['componentType'],type='SCALAR',count=replace.size));next(mesh['primitives'] for mesh in doc['meshes'] if p in mesh['primitives']).append(dict(p,indices=len(doc['accessors'])-1,material=nav))
 assert len(seen)==2,k
 doc['buffers'][0]['byteLength']=len(buf);j=json.dumps(doc,separators=(',',':')).encode();j+=b' '*(-len(j)%4);out=Path('/workspace/bridge'+k+'.glb');out.write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(j)+len(buf),len(j),b'JSON')+j+struct.pack('<I4s',len(buf),b'BIN\0')+buf);url=re.search('cdn/value.*?glb',subprocess.check_output(['spawn','upload',str(out)],text=True))[0];return k,url
with concurrent.futures.ThreadPoolExecutor(4) as pool:results=list(pool.map(work,[f for f in Path('/workspace').glob('retro*.glb') if '396' not in f.name or 'arm' in f.name]))
assert len(results)==15
for k,url in results:
 f=Path(k+'.js');f.write_text(re.sub('cdn/value.*?glb',url,f.read_text()));print(k)
