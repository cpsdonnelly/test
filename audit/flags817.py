import glob,json,sys,os
for root in sys.argv[1:]:
 print('Snapshot',os.path.basename(root))
 for path in sorted(glob.glob(root+'/bal-*.log')):
  rows={};bad=False
  for line in open(path):
   if not line.startswith('GAME '):continue
   r=json.loads(line[5:]);k=r['key'];key=(k,r['side']);bad|=key in rows;rows[key]=r['result']
  if bad or len(rows)!=24 or any(rows.get((k,1-s))!=v for (k,s),v in rows.items()):print('excluded',os.path.basename(path));continue
  n=[sum(v.startswith('SEAT%d WINS'%t) for (k,s),v in rows.items() if not s) for t in (0,1)]
  if max(n)>=11:print(os.path.basename(path),*n,'draws',12-sum(n))
