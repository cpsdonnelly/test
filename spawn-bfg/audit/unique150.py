import glob,gzip,io,os,json,math,collections
for run in ('sharpSnap961','sharpRoles1001'):
 c=collections.Counter();seen=set();sc=set()
 for file in sorted(glob.glob('../'+run+'/snaps/*.gz')):
  size=os.stat(file).st_size
  with open(file,'rb') as stream,gzip.GzipFile(fileobj=io.BytesIO(stream.read(size))) as records:
   for raw in records:
    r=json.loads(raw);sc.add(r['scen']);k=r['key'],r['side'],r['weights'];c['repeat key seat and weights']+=k in seen;seen.add(k);c['games']+=1;c['empty']+=not r['snaps'] or (run=='sharpRoles1001' and not r['fleet']);last=0
    for s in r['snaps']:
     c['positions']+=1;c['turn fault']+=not(last<=s['turn']<=last+1);last=s['turn'];c['side fault']+=s['after'] not in (0,1)
    for s in ([r,*r['snaps']] if run=='sharpRoles1001' else [r]):
     v=s.get('vp');c['vp fault']+=not(isinstance(v,list) and len(v)==2 and all(math.isfinite(i) for i in v))
 print(run,len(sc),dict(c),flush=True)
