import json,gzip,glob,collections,math
c=collections.Counter();sc=collections.Counter()
def pair(x):return isinstance(x,list) and len(x)==2 and all(isinstance(i,(int,float)) and math.isfinite(i) for i in x)
for p in sorted(glob.glob('../sharpRoles1001/snaps/*.gz')):
 with gzip.open(p) as f:
  for i in range(100):
   r=json.loads(f.readline());c['games']+=1;sc[r['scen']]+=1;c['missing final VP']+=not pair(r.get('vp'));c['no callback']+=not r['snaps'];c['empty fleet']+=not r['fleet'];last=0
   for s in r['snaps']:
    c['positions']+=1;c['missing VP']+=not pair(s.get('vp'));c['invalid turn']+=not(last<=s['turn']<=last+1);last=s['turn'];c['invalid side']+=s['after'] not in (0,1)
print(c);print(len(sc),sc)
