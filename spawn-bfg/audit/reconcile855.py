import glob,json,collections,sys,os
print('# Interim balance · immutable runs reported separately\n\nA / D / draw. One result per paired fixture, both orientations required. ! ≥11 wins; ? no wins on at least one side. No severity judgement on incomplete samples.\n')
for d in sys.argv[1:]:
 lines=[];tot=0
 for p in sorted(glob.glob(d+'/bal-*.log')):
  name=os.path.basename(p)[4:-4];pairs={};bad=False
  for line in open(p):
   if not line.startswith('GAME '):continue
   try:r=json.loads(line[5:]); k=r['key'];v=r['result'];s=r['side']
   except Exception:bad=True;continue
   if (k,s) in pairs or not (v.startswith(('SEAT0 WINS','SEAT1 WINS','STALEMATE'))):bad=True
   pairs[k,s]=v
  if bad or len(pairs)!=24 or any(pairs.get((k,1-s))!=v for (k,s),v in pairs.items()):lines.append('incomplete '+name);continue
  tot+=1;a,b=[sum(not s and v.startswith('SEAT%d WINS'%i) for (k,s),v in pairs.items()) for i in range(2)]
  if min(a,b)==0 or max(a,b)>=11 or 'fleet-batch' not in d:lines.append(f'{"!" if max(a,b)>=11 else "?" if min(a,b)==0 else "·"} {name} {a}/{b}/{12-a-b}')
 if tot or lines:print('## '+os.path.basename(d)+' · '+str(tot)+' complete\n\n'+'\n'.join('- '+x for x in lines)+'\n')
