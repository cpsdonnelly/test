# Freeze only complete gzip records. Cut is for QA; not a training source.
import sys,gzip,glob,os,pathlib,collections,json
src,dest=sys.argv[1:];pathlib.Path(dest).mkdir(exist_ok=False);n=0;m=collections.Counter();u=0
for f in glob.glob(src+'/*.ndjson.gz'):
 with gzip.open(f) as a,gzip.open(dest+'/'+os.path.basename(f),'wb',compresslevel=1) as b:
  try:
   for line in a:
    if not line.endswith(b'\n'):continue
    r=json.loads(line);n+=1;m[r['ruleset'][1]]+=1;u+=int(bool(r['snaps']));b.write(line)
  except EOFError: pass
print(n,u,m);assert u>0
