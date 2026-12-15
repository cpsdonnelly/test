from pathlib import Path
import struct,shutil,json
p=Path('/workspace/eval183-ueFi/arrays');q=Path('/tmp/sub218');q.mkdir(exist_ok=True);m=json.loads((p/'meta.json').read_text())
for part in ['train','val','test']:
 d=p/part;t=q/part;t.mkdir(exist_ok=True);off=(d/'off.u32').read_bytes();n=len(off)//4-1;k=128 if part=='train' else 32;v=struct.unpack_from('<I',off,k*4)[0];N=struct.unpack_from('<I',off,n*4)[0]
 for f in d.iterdir():
  if not f.is_file():continue
  a=f.stat().st_size;b=(k+1)*4 if f.name=='off.u32' else a//n*k if a%n==0 else a//N*v;assert b>0,(f,a);(t/f.name).write_bytes(open(f,'rb').read(b))
(q/'meta.json').write_text(json.dumps(m))
