# Probe the bench's real paired force construction in an isolated copy without running the battle step.
from pathlib import Path
import os,sys,subprocess,json,collections
root=Path(sys.argv[1]);s=Path('sharpbench.mjs').read_text();needle='      Math.random=seed(key)\n      // SNAP';assert needle in s;s=s.replace(needle,"""      if(only){return lists.map((b,i)=>[i,a.LIMIT_(i),[L0,L1][i],b.list??null,a.buildPts(b),b.units.length,a.buildWhy(b)||'',own[i],LIM])}
      Math.random=seed(key)
      // SNAP""")
s=s.replace("  if(mode==='pools'){", """  if(mode==='probe'){
 const keys=Object.keys((await run([{match:'?factions'}]))[0].factions)
 const jobs=SCEN_LIST.flatMap(only=>keys.flatMap((id,j)=>Array.from({length:5},(_,i)=>({key:'roster573/'+j+'/'+i,match:id+','+keys[(keys.length+i-j)%keys.length],minds:['heur','heur'],varied:true,only}))))
 const res=await run(jobs);for(let i=0;i<jobs.length;i++)console.log(JSON.stringify([jobs[i].only,...res[i]]))}
  if(mode==='pools'){""")
(root/'probe574.mjs').write_text(s);f=root/'muster574.ndjson'
with f.open('w') as out:subprocess.run(['node','probe574.mjs','probe'],cwd=root,check=True,env=dict(os.environ,SHARP922='1',BUILD='1',VARIED='1',LIMITS=os.getenv('LIMITS','500 750 1000 1500 2000'),SCENS=os.getenv('SCENS','all'),MATCHES='random:100',WORKERS='2'),stdout=out)
a=[(s,*t) for l in f.open() for s,*teams in [json.loads(l)] for t in teams];bad=[(s,i,c,req,b,p,n,e) for s,i,c,req,b,p,n,e,own,L in a if (e or n==0 or p>c) and not(s=='pelu' and c==0 and i==0)];print(len(a),'seats',len(bad),'invalid',bad[:8]);assert a and not bad
