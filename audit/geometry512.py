import json,math
s=json.load(open('audit/blueprintMaps991.json'))['sheets'];rows=[];n=0
for k,v in s.items():
 if v['kind']!='Grid sketch':continue
 n+=1;w,h=v.get('frame')or [180,120]
 for line in v['drawing']:
  t,x,y,*z=line.split();x=float(x);y=float(y);p=[(x,y)]
  if t in ('a','b','r'):p.append((x+float(z[0]),y+float(z[1])))
  if t=='l':p.append((x+float(z[0]),y))
  if t=='v':p.append((x,y+float(z[0])))
  if t=='h':p.append(tuple(map(float,z[:2])))
  if any(a<0 or a>w or b<0 or b>h for a,b in p):rows.append((v['sheet'],line))
print(n,rows[:15]);assert n==99
for r in (8,12.5):
 assert r<20<r+15 and r<math.hypot(3,20)<r+15
 assert 400/math.hypot(17,20)>r
with open('audit/geometry512.md','w') as f:
 print('# Grid checks · 15 Dec\n99 grid sketches checked for point, area and line endpoints vs illustrated frame. Does not verify radii, source dimensions or deployment legality. Outside points (including intended arrivals) for review:',file=f)
 for i,line in rows:print('-',i,line,file=f)
 print('''\n150 Distant Darkness: 120 × 120. Both illustrated orbitals are 20.22cm from centre and dock 20. Both sightlines clear centre by 15.24cm. XR medium radius 8–12.5, well extends 15 beyond. Both within well and see dock at either extreme. Example only.\n86: Circe 40 in. Ring from rim, not centre; no planet radius asserted. 91: dock 19.31 from illustrated centre; do not turn this into a printed range. 118: 15cm data link and 45cm scan are scoring/communication not deployment radii. 127: 15cm entry strips on long edges terminate at short edge. 72: survival points after end only; unresolved planet origin and width. No approvals.''',file=f)
