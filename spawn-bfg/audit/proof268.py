import json
q=json.load(open('audit/missionQueue984.json'));s=json.load(open('audit/blueprintMaps991.json'))['sheets'];p=json.load(open('audit/mapPairs993.json'));assert len(q)==len(s)==len(p)==211
for i,x in enumerate(q,1):
 y=s[x['id']];z=p[str(i)];assert z['id']==x['id'] and y['sheet']==i;assert x['approved']==y['approved']==z['approved'];
 if i in [28,33,40,46,48,53,54,61,65,184]:assert all('257' in str(d) for d in [x,y,z]),i
print('211 matched, 10 corrections tracked, approvals',sum(bool(x['approved']) for x in q))
