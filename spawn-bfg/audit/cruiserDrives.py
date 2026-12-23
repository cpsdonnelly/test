from pathlib import Path
import struct,json,hashlib,numpy as np,subprocess,re,concurrent.futures
names='lunar lunarNova244 gothic dictator dominator tyrant tyrantNova244 mercury mercuryFish257 arm396 arm396Nova244 overlord cardinal dominion mars'.split()
def work(k):
 fast=k in ('mercury','mercuryFish257','cardinal');factor=.84 if fast else .716
 data=Path('/workspace/raised'+k+'.glb').read_bytes();f=Path(k+'.js');src=f.read_text();old=hashlib.sha256(data).hexdigest();assert old in src,(k,old)
 n=struct.unpack_from('<I',data,12)[0];doc=json.loads(data[20:20+n]);buf=bytearray(data[28+n:]);drives=[];done=set();extra=bytearray()
 def array(i):
  a=doc['accessors'][i];b=doc['bufferViews'][a['bufferView']];dim=3 if a['type']=='VEC3' else 1
  return np.frombuffer(buf,dtype={5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']],offset=b.get('byteOffset',0)+a.get('byteOffset',0),count=a['count']*dim).reshape(-1,3)
 for mesh in doc['meshes']:
  for p in list(mesh['primitives']):
   idx=p['attributes']['POSITION'];c=doc['materials'][p['material']]['name']
   if idx in done:continue
   done.add(idx);v=array(idx);z=v[:,2];pick=(z< -9.84)|((z> -8.44)&(z< -8.405)&(c=='midnight'))
   if not pick.any():continue
   assert c in ('midnight','brass','iron','lantern') and pick.sum()==896,(k,c,pick.sum())
   ind=array(p['indices']);hit=pick[ind].all(1);assert np.array_equal(hit,pick[ind].any(1));before=v.copy();x,y,z=before.T
   # Place both separated end caps and every bevel with the rest of its engine.
   axes=np.stack([np.sign(x)*.6245,np.where(y>.2624,1.0595,-.5345)],axis=1)
   dest=np.stack([np.sign(x)*(.7198 if fast else .461),.2624+np.where(y>.2624,1,-1)*(.8967 if fast else .608)],axis=1)
   v[pick,:2]=(before[pick,:2]-axes[pick])*factor+dest[pick]
   assert np.array_equal(before[~pick],v[~pick]) and np.array_equal(v[:,2],z)
   a=doc['accessors'][idx];a.update(min=v.min(0).tolist(),max=v.max(0).tolist());drives.append(c)
   if fast:
    sector=hit&(x[ind]>0).all(1)&(y[ind]>.2624).all(1);assert sector.sum()*4==hit.sum()
    clone=before[ind[sector].ravel()].copy();clone[:,:2]=(clone[:,:2]-[.6245,1.0595])*factor+[0,.2624]
    assert np.linalg.norm(v[pick,:2]-[0,.2624],axis=1).min()>np.linalg.norm(clone[:,:2]-[0,.2624],axis=1).max()+.05
    j=len(doc['accessors']);b=clone.tobytes();doc['accessors'].append(dict(bufferView=len(doc['bufferViews']),componentType=5126,count=len(clone),type='VEC3',min=clone.min(0).tolist(),max=clone.max(0).tolist()));doc['bufferViews'].append(dict(buffer=0,byteOffset=len(buf)+len(extra),byteLength=len(b),target=34962));extra.extend(b);mesh['primitives'].append(dict(attributes={'POSITION':j},material=p['material'],mode=4))
   if c=='brass':
    if fast:assert np.allclose(v[pick].min(0),before[pick].min(0),atol=.002) and np.allclose(v[pick].max(0),before[pick].max(0),atol=.002)
    else:assert abs(v[pick,0]).max()<.9 and v[pick,1].min()>-.8 and v[pick,1].max()<1.4
 assert set(drives)=={'midnight','brass','iron','lantern'} and len(drives)==4
 doc['buffers'][0]['byteLength']=len(buf)+len(extra);j=json.dumps(doc,separators=(',',':')).encode();j+=b' '*(-len(j)%4);out=Path('/workspace/speed'+k+'.glb');out.write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(j)+len(buf)+len(extra),len(j),b'JSON')+j+struct.pack('<I4s',len(buf)+len(extra),b'BIN\0')+buf+extra)
 return f,src,old,out,fast
batch=[work(k) for k in names]
def upload(row):return re.search('cdn/value.(.*?)\\.glb',subprocess.check_output(['spawn','upload',str(row[3])],text=True))[1]
with concurrent.futures.ThreadPoolExecutor(5) as pool:urls=list(pool.map(upload,batch))
for (f,src,old,out,fast),url in zip(batch,urls):
 f.write_text(src.replace(old,url));print(f,5 if fast else 4)
