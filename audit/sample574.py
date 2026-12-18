# Take complete lines only from each (possibly active) concatenated gzip stream. Never alter source.
from pathlib import Path
import json,zlib,collections,gzip,sys
src=Path(sys.argv[1]); dest=Path(sys.argv[2]);dest.mkdir(exist_ok=False);counts=collections.Counter();missing=collections.Counter();empty=collections.Counter();fixtures=set();seen=set();n=0
for f in sorted(src.glob('*.ndjson.gz')):
 with gzip.open(f,'rb') as source,gzip.open(dest/f.name,'wb') as out:
  try:
   for ln in source:
    if not ln.endswith(b'\n'):break
    r=json.loads(ln);assert r['rules']==27; k=r['scen'];counts[k]+=1
    if k=='iyanden':assert r['lists'][1]=='craftworld' and r['pts'][1]>0
    for i in range(2):
     if not r['lists'][i] or not r['pts'][i]:missing[(k,i,r['lists'][i],bool(r['pts'][i]))]+=1
    if not r['snaps']:empty[k]+=1
    else:fixtures.add(r['key']);seen.add((r['key'],r['side'],r['weights']));n+=1
    out.write(ln)
  except EOFError:pass
print(sum(counts.values()),n,len(seen),len(fixtures),counts,missing,empty)
