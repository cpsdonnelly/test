from pathlib import Path
import numpy as np,struct,json,concurrent.futures,re,subprocess
def work(f):
 k=f.stem[6:];data=f.read_bytes();n=struct.unpack_from('<I',data,12)[0];doc=json.loads(data[20:20+n]);buf=bytearray(data[28+n:]);done=set();windows=[];guns=[]
 for mesh in doc['meshes']:
  for p in mesh['primitives']:
   i=p['attributes']['POSITION'];c=doc['materials'][p['material']]['name']
   if i in done:continue
   done.add(i);a=doc['accessors'][i];b=doc['bufferViews'][a['bufferView']];pos=np.frombuffer(buf,dtype='<f4',offset=b.get('byteOffset',0)+a.get('byteOffset',0),count=a['count']*3).reshape(-1,3);x,y,z=pos.copy().T
   def level(*levels):return np.min(abs(y[:,None]-levels),axis=1)<.00035
   if c in ('iron','lantern'):
    w=(z>-3.57)&(z<-3.48)&(y>1.84)&(abs(x)<.5);pos[w,1]+=.29;pos[w,2]-=.048
    if w.any():windows.append(pos[w,1].min())
   if c=='midnight':
    # Lift vault haunch and crown, keeping the foundation where it was.
    w=(z>-6.34)&(z<-3.58)&(abs(x)<.62)&(y>2.52)&(y<2.91);pos[w,1]+=.29
    rear=(z<-5.37)&(z>-6.53)&(abs(x)<.75)&level(3.11,3.17);pos[rear,1]+=.17
    # Narrow rear cornice and spire, join separate tower roofs directly to shafts.
    ledge=(z<-5.26)&(z>-6.56)&level(3.285,3.31,3.43,3.455);pos[ledge,0]*=.78;pos[ledge,2]=np.minimum(z[ledge],-5.40)
    crown=(z<-5.54)&(z>-6.39)&(abs(x)<.42)&level(3.45,3.4602,4.4568,4.467);pos[crown,0]*=.80
    shaft=(z<-5.09)&(z>-5.81)&level(3.193,3.23);pos[shaft,1]+=.10
    roof=(z<-5.14)&(z>-5.76)&level(3.27,3.2804,4.1146,4.125);pos[roof,1]+=.048
   if c in ('brass','lantern'):
    # Recoloured collar faces still used these position buffers; bury them wholly inside rear wall.
    band=(z<-5.04)&(z>-6.56)&(y>(3.15 if c=='lantern' else 3.04))&(y<3.31);pos[band,0]*=.55;pos[band,2]=-5.98+(z[band]+5.98)*.48;pos[band,1]-=.3
   zone=(z>-3.45)&(z<2.8)&(abs(x)<.5)
   if zone.any():guns.append(y[zone].max())
   a['min']=pos.min(0).tolist();a['max']=pos.max(0).tolist()
 assert len(windows)==2 and min(windows)>max(guns)+.08,(k,windows,guns)
 j=json.dumps(doc,separators=(',',':')).encode();j+=b' '*(-len(j)%4);out=Path('/workspace/raised'+k+'.glb');out.write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(j)+len(buf),len(j),b'JSON')+j+struct.pack('<I4s',len(buf),b'BIN\0')+buf);url=re.search('cdn/value.*?glb',subprocess.check_output(['spawn','upload',str(out)],text=True))[0];return k,url,min(windows),max(guns)
with concurrent.futures.ThreadPoolExecutor(4) as pool:results=list(pool.map(work,Path('/workspace').glob('bridge*.glb')))
assert len(results)==15
for k,url,w,g in results:
 f=Path(k+'.js');f.write_text(re.sub('cdn/value.*?glb',url,f.read_text()));print(k,w,g)
