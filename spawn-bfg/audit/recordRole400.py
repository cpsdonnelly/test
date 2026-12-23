# Offline disposable diagnostic copy. Run from the world, never inside either archive.
from pathlib import Path
import shutil,tempfile,subprocess,os,sys
root=Path('../battle-blind400').resolve(); node='/tmp/fleet-runtime/node_modules/node24/bin/node'
work=Path(tempfile.mkdtemp(prefix='role400-')); print(work,flush=True)
src=work/'src'; shutil.copytree(root/'src',src);shutil.copyfile('audit/roleSelection400.json',work/'cases.json')
for f in ('prefix','milestone.json','evidence.ndjson'): (work/f).symlink_to(root/f)
def inject(path,patches):
 s=path.read_text()
 for at,extra in patches:
  assert s.count(at)==1,(at,s.count(at));s=s.replace(at,extra)
 path.write_text(s)
# Apply taps to the adapter's generated source, leaving the original game bytes as the identity.
taps=[('async function moveShip(s,p){',"async function moveShip(s,p){if(!FORK)globalThis.diag?.('move',s,null,[p?.x,p?.z,p?.yaw,!!p?.off,s.order]);"),('function bestMoves(s) {',"function bestMoves(s) {if(!FORK)globalThis.diag?.('plan',s);"),('if (v > bv) { bv = v; best = p; }\n    const straight=',"if(!FORK)globalThis.diag?.('grid',s,null,[v,p.x,p.z,p.yaw]);if (v > bv) { bv = v; best = p; }\n    const straight="),('if(one&&!await confirm820(best.m,\'Fire\',best.t))',"if(!FORK)globalThis.diag?.('gunPick',best.m,best.t,[bv]);if(one&&!await confirm820(best.m,'Fire',best.t))"),('async function charge102(){',"async function charge102(){if(!FORK)globalThis.diag?.('chargeWindow',G.pk);"),('s.charging++;say(',"s.charging++;if(!FORK)globalThis.diag?.('charged',s);say("),('G.holder877=s;s.captive877=true;',"G.holder877=s;s.captive877=true;if(!FORK)globalThis.diag?.('capture',s,t);"),('globalThis.bfgBench?.observe?.launch(m,wing)',"if(!FORK)globalThis.diag?.('launch',m,goal?.ship,[!!wing]);globalThis.bfgBench?.observe?.launch(m,wing)"),('function benchDone(mine, theirs,points198=false) {',"function benchDone(mine, theirs,points198=false) {if(!FORK)globalThis.diag?.('verdict',null,null,[mine,theirs,G.result,G.resultSub]);")]
import json
g=(src/'game.js').read_text()
for t,v in taps: assert g.count(t)==1,(t,g.count(t))
inject(src/'audit/loadgame.mjs',[("src + `\\nexport",'src'+''.join('.replace('+json.dumps(t)+',()=>'+json.dumps(v)+')' for t,v in taps)+" + `\\nexport")])
block='''const trace=[];let current=null;
      globalThis.diag=key==='warm'?null:(kind,s,t,extra)=>{
        const g=a.G,id=q=>q?g.ships.indexOf(q):null;
        if(kind==='grid'){
          if(!current||current.id!==id(s))return;
          current.n++;current.top.push(extra);current.top.sort((a,b)=>b[0]-a[0]);current.top.length=Math.min(current.top.length,3);return
        }
        const state=q=>q?[q.team,q.cls,q.x,q.z,q.yaw,q.hp,!!q.dead,!!q.escaped,!!q.disengaged,!!q.low,!!q.unit?.reserve,q.charging||0,!!q.spent129,!!q.broken129,!!q.off,!!q.fixed,!!q.transport,!!q.captive877]:null;
        const e={turn:g.turn,phase:g.phase,kind,id:id(s),target:id(t),before:state(s),extra};
        if(kind==='plan'){current=e;e.n=0;e.top=[]}
        if(kind==='turn'||kind==='verdict'){e.ships=g.ships.map(state);e.ap=g.ap;e.pk=id(g.pk);e.down=!!g.machDown;e.holder=id(g.holder877);e.past=g.past1048}
        if(trace.length<60000)trace.push(e);else throw Error('trace limit')
      };
      globalThis.bfgSnap=team=>{globalThis.diag?.('turn',null,null,[team]);'''
main='''  if(mode==='roleStudy'){
   try{
    const {checkpoints}=await import('./audit/pilotWins.mjs');const config=pilotConfig();
    const cp=await checkpoints('../prefix',400000,PARAMS,config);
    const cases=JSON.parse(readFileSync('../cases.json','utf8'));
    const {isDeepStrictEqual}=await import('node:util');
    for(const [n,c] of Object.entries(cases).sort(([a],[b])=>a.localeCompare(b))){
      const jobs=[true,false].map(tuned=>({...c.f,seat922:c.side,pilot:true,varied:true,minds:[tuned?'sharp':'heur','heur'],weights:tuned?cp.now:null}));
      const rs=await run(jobs);
      const ok=rs.map((o,i)=>{const {diag,...r}=o;return isDeepStrictEqual(r,i?c.normal:c.expected)});
      appendFileSync('../out.jsonl',JSON.stringify({n,ok,rs})+'\\n');console.log(n,ok,rs.map(o=>o.diag?.length));
    }
   }finally{await Promise.all(pool.map(w=>w.terminate()))}process.exit(0)
  }
'''
inject(src/'checkpoint.mjs',[('globalThis.bfgSnap=team=>{',block),('if(pilot)playedRows.push(observe(a,side,key,match,LIM))','if(pilot){playedRows.push(observe(a,side,key,match,LIM));globalThis.diagLast=trace;globalThis.diag=null}'),('return {...(pilot?{played:playedRows}:{}),','return {...(pilot?{played:playedRows,diag:globalThis.diagLast}:{}),'),("  if(mode==='blind400'){",main+"  if(mode==='blind400'){")]);
subprocess.run([node,'checkpoint.mjs','roleStudy'],cwd=src,env=dict(PATH=os.getenv('PATH'),SHARP922='1',SCENS='all',MATCHES='random:100',WINW='3',VARIED='1',OPP='mix',WORKERS='2',RECYCLE='300'),check=True)
