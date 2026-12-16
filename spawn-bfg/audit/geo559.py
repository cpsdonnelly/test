import json,math
maps=json.load(open('audit/blueprintMaps991.json'))['sheets'];q=json.load(open('scenarios/codes.json'))['scenarios'];seen=set();n=0
with open('audit/rings559.md','w') as out:
 print('# 16 Dec · ring bounds (illustrations, not printed dimensions)\n\nSheet | Code | Radius | Minimum clearance to frame\n---|---|---|---',file=out)
 for k,v in maps.items():
  code=q[k]['code'];assert code not in seen;seen.add(code)
  if v['kind']!='Grid sketch':continue
  w,h=v.get('frame')or [180,120]
  for line in v['drawing']:
   if line.startswith('c '):
    x,y,r=map(float,line.split()[1:4]);s=min(x,y,w-x,h-y)-r;assert s>=0 and r>0;n+=1
    print(f"{v['sheet']} | {code} | {r:g} | {s:g}",file=out)
print(n,len(seen))
