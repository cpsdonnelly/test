import {gamesIn,savedFiles} from '../learned/packing.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {Tail,version,collect,advance,allowed,stagePlan,resultAt,drawScenario,nudges,freshState,stepSize} from '../pilotTune.mjs'
import {GOAL_SCENS,liveHard} from '../learned/trainingGoals.mjs'
import {TRAIN_FAN_SCENS} from '../learned/features.mjs'
import {releasedKeys} from '../publicSheets.js'
import {compare} from './matchedPilot.mjs'
const obs={scenario:'fleet',role:'a',own:'imperial',enemy:'chaos',list:'gothic',other:'incursion',rules:['a:std'],key:'s',match:'a,b',side:0}
const pair={played:[obs,{...obs,role:'d',side:1,own:'chaos',enemy:'imperial',list:'incursion',other:'gothic'}]}
const fx=[{key:'s',match:'a,b'}],{seats,tags}=collect([pair],[pair],fx)
assert.deepEqual(seats,{'fleet:a':2,'fleet:d':2})
assert.throws(()=>collect([pair],[{played:[obs,obs]}],fx));assert.throws(()=>collect([pair],[{runaway:1}],fx))
const yes=['risk','wear_car','risk@imperial','wear!chaos','wear@Lgothic','lead!Lincursion','goal#fleet:a','bold#F10:d','risk#S100:a','risk%a:std']
const no=['risk@tau','risk!tau','risk@Lbastion','risk!Lharvest','risk#clash:a','risk#F30:d','risk#S200:d','risk%a:bag']
const params=[...yes,...no].map(k=>({k,lo:-1,hi:1,scale:1})),u=params.map(()=>.2)
for(const stage of ['masked','base','family','seat']){
 const can=params.map(p=>allowed(p.k,stage,new Set(['fleet:a'])))
 const moved=advance(params,u,can,freshState(params.length),{diffs:[1],tags,dirs:[u.map(()=>1)],c:.1,step:.01}).u.flatMap((x,i)=>x===.2?[]:[params[i].k])
 assert.deepEqual(moved,stage==='masked'?yes:stage==='base'?yes.slice(0,4):stage==='family'?yes.slice(7,9):[yes[6]])
}
{ // a weight learns only from its own matchups, and finds its value through heavy noise
 const P=['a','b@tau','c@orks'].map(k=>({k,lo:-1,hi:1,scale:1})),goal=[.3,.3,-.3];let x=[0,0,0],st=freshState(3),seen=0
 const rnd=(()=>{let n=7;return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296})(),tail=[]
 for(let k=0;k<150;k++){
  const c=.1,dirs=[],own=[],diffs=[]
  for(let i=0;i<200;i++){const D=nudges(k,i,3),tau=i%5===0;dirs.push(D);own.push(new Set(tau?['@tau']:[]))
   let d=(goal[0]-x[0])*D[0]*2*c*3;if(tau)d+=(goal[1]-x[1])*D[1]*2*c*3;diffs.push(d+(rnd()+rnd()+rnd()-1.5)*2)}
  const o=advance(P,x,[1,1,1],st,{diffs,tags:own,dirs,c,step:stepSize(k)});x=o.u;st=o;if(k>=120)tail.push(x)
 }
 const m=[0,1,2].map(i=>tail.reduce((a,q)=>a+q[i],0)/tail.length)
 assert(Math.abs(m[0]-.3)<.08&&Math.abs(m[1]-.3)<.15,m.join());assert.equal(x[2],0)
 // nudges are balanced and unrelated between weights and between matchups
 const D=Array.from({length:500},(_,i)=>nudges(3,i,300));let worst=0
 for(let a=0;a<300;a+=3)for(let b=0;b<a;b+=7)worst=Math.max(worst,Math.abs(D.reduce((q,r)=>q+r[a]*r[b],0))/500)
 for(let i=1;i<500;i++)worst=Math.max(worst,Math.abs(D[i].reduce((q,v,j)=>q+v*D[i-1][j],0))/300*.77)
 assert(worst<.25,'related nudges '+worst)
}
const t=new Tail();for(let i=1;i<=200;i++){t.add({x:i});assert.equal(t.mean().x,i-(Math.ceil(i/5)-1)/2)}
assert.equal(stagePlan('base').eligible.size,0);assert.throws(()=>stagePlan('family'))
{ // a goal mission holds two tickets; the pool is finished missions only; the live weights load
 let n=0;const list=['fleet','convoy'],seeded=s=>()=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>15;h=Math.imul(h,2246822519);return((h^h>>>13)>>>0)/4294967296}
 for(let i=0;i<6000;i++)if(drawScenario(seeded,'k'+i,list,GOAL_SCENS,2)==='convoy')n++
 assert(n>3800&&n<4200,'goal draws '+n)
 assert(TRAIN_FAN_SCENS.every(s=>releasedKeys.includes(s)));assert([...GOAL_SCENS].filter(s=>s.startsWith('fan')).every(s=>TRAIN_FAN_SCENS.includes(s)))
 assert(Object.keys(liveHard()).length>2000)
}
const gate={reference:'r',masked:'m',tail:'t',version,games:110000,reviewed:true,confirmed:{family:'parent'},seats:['fleet:a','fleet:d']}
const prior={id:'parent',version,stage:'family',steps:50,gamesTotal:100000,weights:{},coverage:{'fleet:a':99,'fleet:d':100}}
assert.throws(()=>stagePlan('seat',gate,prior));assert.deepEqual([...stagePlan('seat',gate,prior,100).eligible],['fleet:d'])
assert.throws(()=>stagePlan('family',gate,prior))
const root=fs.mkdtempSync(path.join(os.tmpdir(),'pilot-check-'))
try{
 const trial=root+'/trial',ref=root+'/ref',fake=root+'/fake'
 for(let i=0;i<55;i++){
  const row={k:i,games:2000,gamesTotal:(i+1)*2000,winWeight:3,scenarios:['fleet'],weights:{risk:i}}
  fs.appendFileSync(ref,JSON.stringify(row)+'\n');fs.appendFileSync(fake,JSON.stringify({...row,pilot:version,stage:'masked',paired:'ok',matched:500,skipped:[]})+'\n')
 }
 const out=await compare(ref,fake,110000,p=>JSON.parse(fs.readFileSync(p,'utf8').trim().split('\n').at(-1)).weights.risk)
 assert.equal(out.tail,49);assert.equal(out.masked,54);assert.equal(out.reviewed,false);assert.equal(out.pairs,27500)
 await assert.rejects(compare(ref,fake,112000,()=>{}))
 const env={PATH:process.env.PATH,NO_CHECKS:'1',WORKERS:'1',SCENS:'fleet raid',MATCHES:'gothic,incursion',WINW:'3',MODES:'std bag',SNAP:root+'/snaps',SNAPRATE:'1'}
 const run=n=>execFileSync(process.execPath,['sharpbench.mjs','tune',String(n),'1',trial],{env,encoding:'utf8',maxBuffer:8000000})
 run(1);const saved=fs.readFileSync(trial,'utf8');run(6)
 const text=fs.readFileSync(trial,'utf8');assert(text.startsWith(saved))
 const rows=text.trim().split('\n').map(JSON.parse),res=JSON.parse(fs.readFileSync(trial+'.result'))
 assert.equal(rows.length,6);assert.equal(res.gamesTotal,24);assert.equal(res.tailSteps,2);assert.deepEqual(res.weights,resultAt(rows))
 assert(fs.readdirSync(root+'/snaps').length>0)
 for(const f of savedFiles(root+'/snaps'))for await(const g of gamesIn(root+'/snaps/'+f))assert.equal(g.purpose,'candidate','tuning games feed the learned evaluation')
 let idle=0,changes=0
 for(const [i,row] of rows.entries()){
  assert.equal(row.matched,1);assert.equal(row.skipped.length,0);assert.equal(Object.values(row.seatGames).reduce((s,n)=>s+n),4)
  for(const [k,v] of Object.entries(row.weights)){
   const suffix=k.match(/[@!#%].*$/)?.[0];if(!suffix)continue
   const old=rows[i-1]?.weights[k]??0
   if(!row.observed.includes(suffix)){assert.equal(v,old,k);idle++}else if(old!==v)changes++
  }
 }
 assert(idle>0&&changes>0)
 { const hard=liveHard(),first=root+'/base'
  execFileSync(process.execPath,['sharpbench.mjs','tune','2','1',first],{env:{...env,PILOT_STAGE:'base',START:'hard',GOALW:'2'},encoding:'utf8',maxBuffer:8000000})
  const r=fs.readFileSync(first,'utf8').trim().split('\n').map(JSON.parse),shared=k=>!/[#%]|[@!]L/.test(k)
  assert.equal(r[0].config.start,'hard');assert.equal(r[0].config.goalWeight,2);assert.equal(r[0].initial.brace,hard.brace)
  for(const [k,v] of Object.entries(r[1].weights))if(!shared(k))assert.equal(v,r[0].initial[k],k)
  assert(Object.keys(r[1].weights).some(k=>shared(k)&&r[1].weights[k]!==r[0].initial[k]))
  console.log('first stage:',Object.keys(r[1].weights).filter(shared).length,'shared weights of',Object.keys(r[1].weights).length)
 }
 console.log('pilot guards, masks, stages, comparison, resume and snapshots passed; 24 simulated games;',idle,'unplayed offsets unchanged;',changes,'active changes')
}finally{fs.rmSync(root,{recursive:true,force:true})}
