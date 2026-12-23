// Read-only accounting for a committed prefix, not an additional trainer.
import {createReadStream,writeFileSync} from 'node:fs'
import {createInterface} from 'node:readline'
import assert from 'node:assert/strict'
import {schedule} from './pilotDraws.mjs'
import {version} from '../pilotTune.mjs'
import {matchedConfig} from './pilotReference.mjs'
const [root,end,out]=process.argv.slice(2),limit=Number(end)/2000
assert(Number.isSafeInteger(limit)&&limit>0&&out,'RUN_DIRECTORY GAMES NEW_REPORT')
const capped=new Map(),lines=name=>createInterface({input:createReadStream(root+'/'+name),crlfDelay:Infinity})
// The pinned worker can return RUNAWAY from its scenario warm-up before
// starting the requested game. 'warm' has no key. Infer only a unique
// skipped job in this step, checking its seeded scenario from a logged draw.
const warm=new Map(),draws=new Map()
let step=-1
const plan=await schedule(root)
const scheduleCounts={},acceptedDraws={},episodeSurplus={}
for await(const line of lines('log')){
 const start=/^STEP (\d+) of .* masked epoch 210 /.exec(line)
 if(start){step=Number(start[1])-1;if(step>=limit)break}
 const draw=/^pair (sharp2m4545-(\d+)\/(\d+)\/([^/]+)\/)0 /.exec(line)
 if(draw){
  const id=draw[2]+'/'+draw[3];assert.equal(+draw[2],step)
  if(draws.has(id))assert.equal(draws.get(id),draw[1])
  draws.set(id,draw[1])
 }
 const w=/RUNAWAY warm (\S+) turn (\d+)/.exec(line)
 if(w){
  assert(step>=0);if(!warm.has(step))warm.set(step,[])
  warm.get(step).push({scenario:w[1],turn:+w[2],source:'warm, inferred from unique skip and seeded draw'})
 }

 const m=/RUNAWAY sharp2m4545-(\d+)\/(\d+)\/([^/]+)\/([0-4]) (\S+) turn (\d+)/.exec(line)
 if(!m||+m[1]>=limit)continue
 const index=5*Number(m[2])+Number(m[4]),key=m[1]+'/'+index
 if(!capped.has(key))capped.set(key,[])
 capped.get(key).push({match:m[3],scenario:m[5],turn:Number(m[6])})
}
let previous,layout,steps=0,accepted=0,excluded=0,untouched=0,moved=0
const totals={},skips=[],receipts=[]
for await(const line of lines('ledger')){
 const row=JSON.parse(line)
 assert.equal(row.pilot,version);assert.equal(row.stage,'masked');matchedConfig(row.config,210)
 layout??=row.layout;assert(layout&&row.layout===layout);assert.equal(row.k,steps);assert.equal(row.games,2000);assert.equal(row.gamesTotal,2000*(steps+1))
 assert.equal(row.matched+row.skipped.length,500);assert.equal(new Set(row.skipped).size,row.skipped.length)
 assert.equal(row.config.code,plan.code);assert.deepEqual(row.scenarios,row.config.scenarios)
 const jobs=plan.fixtures(steps,row.scenarios,draws),direct={}
 for(const [index,{scenario}] of jobs.entries()){
  scheduleCounts[scenario]=(scheduleCounts[scenario]||0)+4
  if(row.skipped.includes(index))continue
  acceptedDraws[scenario]=(acceptedDraws[scenario]||0)+4
  direct[scenario]=(direct[scenario]||0)+4
 }
 const missing=row.skipped.filter(i=>!capped.has(steps+'/'+i))
 if(warm.has(steps)){
  const events=warm.get(steps)
  assert(missing.length===1&&events.length===1,'ambiguous warm-up in step '+steps)
  const index=missing[0],{key,scenario}=jobs[index]
  assert.equal(scenario,events[0].scenario,'warm-up did not match selected scenario')
  capped.set(steps+'/'+index,[{...events[0],inferredKey:key}]);warm.delete(steps)
 }
 for(const index of row.skipped){
  const key=steps+'/'+index
  assert(Number.isInteger(index)&&index>=0&&index<500&&capped.has(key),'missing timeout evidence '+key)
  for(const e of capped.get(key))if(e.match)assert.equal(e.match,jobs[index].match)
  skips.push({step:steps,index,events:capped.get(key)});capped.delete(key)
 }
 const active=new Set(row.observed),counts={a:0,d:0},scenarios=new Set()
 for(const [id,n] of Object.entries(row.seatGames)){
  const [scen,role]=id.split(':');assert(row.scenarios.includes(scen)&&['a','d'].includes(role));assert(Number.isInteger(n)&&n>0&&n%2===0)
  assert(active.has('#'+id));scenarios.add(scen);counts[role]+=n;totals[id]=(totals[id]||0)+n
 }
 // Compare only net transfers: no attribution of a particular pirate
 // battle to one prologue when multiple prologues share the same target.
 let redirected=0,received=0
 for(const id of row.scenarios){
  const played=(row.seatGames[id+':a']||0)+(row.seatGames[id+':d']||0)
  if(plan.redirects.includes(id)){assert.equal(played,0);redirected+=direct[id]||0;continue}
  const extra=played-(direct[id]||0);assert(extra>=0,'unexplained missing scenario '+id)
  if(extra){episodeSurplus[id]=(episodeSurplus[id]||0)+extra;received+=extra}
 }
 assert.equal(received,redirected)
 for(const role of ['a','d'])assert.equal(counts[role],row.matched*2)
 for(const tag of active)if(tag.startsWith('#')&&!/^#[FS]/.test(tag))assert(row.seatGames[tag.slice(1)]>0)
 previous??=row.initial;assert.equal(Object.keys(row.weights).length,15348)
 let idle=0,changed=0
 for(const [name,v] of Object.entries(row.weights)){
  assert(Number.isFinite(v)&&Number.isFinite(previous[name]));const suffix=name.match(/[@!#%].*$/)?.[0]
  if(suffix&&!active.has(suffix)){assert.equal(v,previous[name],'unplayed offset moved: '+name);idle++}
  else if(v!==previous[name])changed++
 }
 previous=row.weights;untouched+=idle;moved+=changed;accepted+=4*row.matched;excluded+=4*row.skipped.length
 receipts.push({step:++steps,attempted:2000,counts,scenarios:scenarios.size,excluded:4*row.skipped.length,idle,changed})
 if(steps===limit)break
}
assert.equal(steps,limit);assert.equal(capped.size,0);assert.equal(warm.size,0);assert.equal(accepted+excluded,Number(end))
const redirects=Object.fromEntries(plan.redirects.map(id=>[id,acceptedDraws[id]||0]))
const missing=Object.keys(acceptedDraws).filter(id=>!plan.redirects.includes(id)&&!totals[id+':a']&&!totals[id+':d'])
const summary={redirects,missing,drawn:Object.keys(scheduleCounts).length,steps,attempted:+end,accepted,excluded,scenarioRoles:Object.keys(totals).length,scenarios:new Set(Object.keys(totals).map(k=>k.split(':')[0])).size,inactiveOffsetChecks:untouched,changedWeightSteps:moved}
writeFileSync(out,JSON.stringify({layout,summary,skips,receipts,totals,scheduleCounts,acceptedDraws,episodeSurplus},null,2)+'\n',{flag:'wx'})
console.log(JSON.stringify({summary,skips,last:receipts.at(-1)}))
