// Offline readout only. Compare on both sides of each seed. Matched quartet is the unit of evidence.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {checkpoints} from './audit/pilotWins.mjs'
export async function blind({params,config,fixtures,run,scenarios}){
 const m=JSON.parse(fs.readFileSync('../milestone.json','utf8'))
 assert(m.games===400000 && m.epoch===210 && m.settlement?.length && m.stage==='masked')
 assert(config.epoch===210 && scenarios.length===209 && params.length===15348)
 assert(!process.env.SNAP && !process.env.SEARCH && !process.env.BUILD)
 const cp=await checkpoints('../prefix',400000,params,config)
 assert(cp.stage==='masked')
 const tag='independent400k-v1', draws=10, jobs=[]
 const plan=scenarios.flatMap((only,i)=>fixtures(tag+'/'+i,1).slice(0,draws).map(f=>({...f,only})))
 assert.equal(new Set(plan.map(f=>f.key)).size,2090)
 for(const f of plan)for(const seat922 of [0,1])for(const tuned of [false,true]){
  jobs.push({...f,seat922,pilot:true,varied:true,minds:[tuned?'sharp':'heur','heur'],weights:tuned?cp.now:null})
 }
 const file='../evidence.ndjson', done=fs.existsSync(file)?fs.readFileSync(file,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse):[]
 const counts=()=>({wins:0,draws:0,losses:0})
 const stats={normal:counts(),tuned:counts()}, deltas=[],actual=new Set(),excluded={cap:0,mismatch:0}
 const count=(x,v)=>{assert([0,.5,1].includes(v));x[v===1?'wins':v===0?'losses':'draws']++}
 for(let i=0;i<plan.length;i+=10){
  const f=plan.slice(i,i+10),rows=done[i/10]??{id:m.result,f,r:await run(jobs.slice(i*4,(i+10)*4))}
  assert.equal(rows.id,m.result);assert.deepEqual(rows.f,f);assert.equal(rows.r.length,40)
  if(!done[i/10])fs.appendFileSync(file,JSON.stringify(rows)+'\n')
  for(let j=0;j<10;j++){
   const r=rows.r.slice(j*4,j*4+4)
   if(r.some(x=>x.runaway)){excluded.cap++;continue}
   if(r.some(({played:p},k)=>p?.length!==1||p[0].key!==f[j].key||p[0].match!==f[j].match||p[0].side!==(k>>1)||JSON.stringify(p)!==JSON.stringify(r[k^1].played))){excluded.mismatch++;continue}
   for(const x of r)actual.add(x.played[0].scenario)
   r.forEach((x,k)=>count(k%2?stats.tuned:stats.normal,x.score))
   deltas.push((r[1].score-r[0].score+r[3].score-r[2].score)/2)
  }
 }
 const n=deltas.length;assert(n>1)
 const delta=deltas.reduce((a,b)=>a+b,0)/n,se=Math.sqrt(deltas.reduce((a,b)=>a+(b-delta)**2,0)/n/(n-1))
 const result={checkpoint:m.result,epoch:210,games:400000,tag,requestedScenarios:209,actualScenarios:actual.size,fixtures:plan.length,scheduled:jobs.length,excluded,counted:n*4,...stats,scoreDelta:delta,pairedSE:se,diagnosticOnly:true}
 fs.writeFileSync('../report.tmp',JSON.stringify(result)+'\n');fs.renameSync('../report.tmp','../report.json')
}
