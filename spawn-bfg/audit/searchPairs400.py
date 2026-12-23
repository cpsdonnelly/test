# One offline study. Run from world; the blind archive and training are read-only.
import json,os,sys,shutil,subprocess,collections
from pathlib import Path
root=Path('../battle-blind400').resolve();work=Path('../battle-search400').resolve();src=work/'src';node='/tmp/fleet-runtime/node_modules/node24/bin/node'
work.mkdir(exist_ok=True)
if not src.exists():shutil.copytree(root/'src',src)
for f in ('prefix','milestone.json'):
 if not (work/f).exists():(work/f).symlink_to(root/f)
cases=json.load(open('audit/roleSelection400.json'));inv={v['seat']:k for k,v in cases.items()}; rows=collections.defaultdict(list)
for line in open(root/'evidence.ndjson'):
 x=json.loads(line)
 for i,f in enumerate(x['f']):
  r=x['r'][i*4:i*4+4]
  if any(a.get('runaway') or len(a.get('played',[]))!=1 or a.get('played')!=r[j^1].get('played') or a['played'][0]['side']!=j//2 or a['played'][0]['key']!=f['key'] or a['played'][0]['match']!=f['match'] for j,a in enumerate(r)):continue
  for a in r[1::2]:
   p=a['played'][0];k=p['scenario']+':'+p['role']
   if k in inv:rows[inv[k]].append(dict(n=inv[k],f=f,ref=a,side=p['side'],gate=p['scenario'] not in ('docks','hidden')))
plan=[rows[k][i] for i in range(20) for k in sorted(rows) if i<len(rows[k])];assert len(rows)==62 and len(plan)==635 and sum(x['ref']['score']==0 for x in plan)==500
for i,t in enumerate(plan):t['id']=i
fp=work/'schedule.json';text=json.dumps(plan,indent=1);assert not fp.exists() or fp.read_text()==text;fp.write_text(text)
s=(root/'src/checkpoint.mjs').read_text()
def patch(old,new):
 global s
 assert s.count(old)==1,old
 s=s.replace(old,new)
patch("await pair({...msg,key:'warm',only:s,seat0:true})","await pair({...msg,key:'warm',only:s,seat0:true,minds:['sharp','heur']})")
patch('a.newGame();await a.scenarioPhase();', '''globalThis.bfgSearchStats={picks:0,changed:0,rollouts:0,ms:0};
      a.newGame();await a.scenarioPhase();''')
patch('if(pilot)playedRows.push(observe(a,side,key,match,LIM))', '''if(pilot){playedRows.push(observe(a,side,key,match,LIM));globalThis.details={...globalThis.bfgSearchStats,turn:a.G.turn,verdict:String(a.G.resultSub||'').slice(0,300)}}''')
patch('return {...(pilot?{played:playedRows}:{}),','return {details:globalThis.details,...(pilot?{played:playedRows}:{}),')
patch('if(res[i].error)throw Error(res[i].error);', '''if(res[i].error){console.error('quarantined',jobs[i].id,res[i].error);await w.terminate();w=pool[k]=new Worker(here);used[k]=0}
    if(jobs[i].arm)appendFileSync('../observed.jsonl',JSON.stringify({id:jobs[i].id,arm:jobs[i].arm,result:res[i]})+'\\n');''')
patch("  if(mode==='blind400'){",'''  if(mode==='searchPairs'){
    try{
      const {checkpoints}=await import('./audit/pilotWins.mjs');const cp=await checkpoints('../prefix',400000,PARAMS,pilotConfig());
      const plan=JSON.parse(readFileSync('../schedule.json','utf8'));
      const done=new Set(readFileSync('../observed.jsonl','utf8').split('\\n').filter(Boolean).map(l=>{let x=JSON.parse(l);return x.id+':'+x.arm}));
      const jobs=plan.flatMap(({f,side,gate,id})=>['off','on'].map(arm=>({...f,arm,id,seat922:side,pilot:true,varied:true,minds:[arm==='on'&&gate?'search':'sharp','heur'],weights:cp.now}))).filter(x=>!done.has(x.id+':'+x.arm));
      await run(jobs)
    }finally{await Promise.all(pool.map(w=>w.terminate()))}
    process.exit(0)
  }
  if(mode==='blind400'){''')
(src/'compare.mjs').write_text(s);(work/'observed.jsonl').touch();print('planned',len(plan),'pairs',sum(x['gate'] for x in plan),'eligible',flush=True)
with open(work/'run.log','a') as log:
 r=subprocess.run([node,'compare.mjs','searchPairs'],cwd=src,env=dict(PATH=os.getenv('PATH'),SHARP922='1',SCENS='all',MATCHES='random:100',WINW='3',VARIED='1',OPP='mix',WORKERS='3',RECYCLE='65',SEARCH='8,4,3,1,1'),stdout=log,stderr=subprocess.STDOUT)
print((work/'run.log').read_text()[-1200:]);r.check_returncode()
subprocess.run(['python3','audit/searchRead400.py'],check=True)
