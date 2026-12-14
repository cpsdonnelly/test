import json,math
r=json.loads(open('../sharpRoles1001/sharp-mix.ndjson.checks').readlines()[4]);assert r['games']==100000
v=[q['score'] for q in r['res']];assert len(v)==60 and set(v)=={0,1}
for i,n in enumerate(['normal','stock','sharp']):assert sum(v[i::3])==int(r[n].split('-')[0])
for i in range(2):
 d=[a-b for a,b in zip(v[2::3],v[i::3])];x,y=d.count(1),d.count(-1);print(['Normal','Stock'][i],x,y,20-x-y,min(1,2*sum(math.comb(x+y,k) for k in range(min(x,y)+1))/2**(x+y)))
