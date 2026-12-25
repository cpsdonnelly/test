// Offline only. A masked step uses battle observations, never the requested
// roster: printed fleets, campaign transitions and forced modes can replace it.
import fs from 'node:fs'
import {createInterface} from 'node:readline'
import {SCEN_FAM} from './scenfam.js'
export const version='perpair-1'
export function observe(a,side,key,match,limit){
 const role=side===a.ATK()?'a':'d',scenario=a.G.scen
 return {key,match,side,limit,scenario,role,own:a.sharpFac(side),enemy:a.sharpFac(1-side),list:a.sharpList(side),other:a.sharpList(1-side),rules:a.rulesKeys(a.G)}
}
export function collect(plus,minus,fx){
 if(!plus.length||plus.length!==minus.length||plus.length!==fx.length)throw Error('incomplete SPSA pair set')
 const active=new Set(),seats={},samples=[],skipped=[],tags=[]
 for(let i=0;i<fx.length;i++){
  const p=plus[i],m=minus[i]
  if(p.runaway||m.runaway){skipped.push(i);continue}
  if(p.played?.length!==2||JSON.stringify(p.played)!==JSON.stringify(m.played))throw Error('unpaired Sharp fixtures '+fx[i].key)
  const own=new Set(),add=t=>{own.add(t);active.add(t)}
  for(const [side,o] of p.played.entries()){
   if(o.side!==side||o.key!==fx[i].key||o.match!==fx[i].match||!o.scenario||!['a','d'].includes(o.role)||!o.own||!o.enemy)throw Error('missing played identity '+fx[i].key)
   const seat=o.scenario+':'+o.role,fc=SCEN_FAM[o.scenario]
   add('#'+seat);add('@'+o.own);add('!'+o.enemy)
   if(o.list)add('@L'+o.list)
   if(o.other)add('!L'+o.other)
   if(fc){add('#F'+fc.slice(0,2)+':'+o.role);add('#S'+fc+':'+o.role)}
   for(const r of o.rules)add('%'+r)
   seats[seat]=(seats[seat]||0)+2 // one actual game per sign
  }
  samples.push(i);tags.push(own)
 }
 if(!samples.length)throw Error('no complete matched observations')
 return {active,seats,samples,skipped,tags}
}
export function allowed(key,stage,eligible){
 const suffix=key.match(/[@!#%].*$/)?.[0]||''
 if(stage==='masked')return true
 if(stage==='base')return !suffix||/^[@!](?!L)/.test(suffix)
 if(stage==='family')return /^#[FS]\d+:[ad]$/.test(suffix)
 if(stage==='seat')return suffix.startsWith('#')&&eligible.has(suffix.slice(1))
 throw Error('bad stage '+stage)
}
/* One matchup's own random nudges: +1 or -1 for every weight, the same for its plus and its minus game. */
export function nudges(k,i,n,salt=0){
 let a=Math.imul(k+1,0x9E3779B1)^Math.imul(i+1,0x85EBCA6B)^salt
 const next=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return (t^t>>>14)>>>0} // mulberry32
 next();a^=next();return Int8Array.from({length:n},()=>next()&0x80000000?1:-1)
}
export const freshState=n=>({m:Array(n).fill(0),v:Array(n).fill(0),t:Array(n).fill(0)})
export const stepSize=k=>.012/(1+k/25)**.602
/* Each weight learns only from the matchups it was in. `diffs` is plus minus minus for each matchup, `tags` what was on
   the table, `dirs` its nudges. The step follows each weight's own record: near full size when its signal keeps the
   same sign, small when it flips about. Weights not played keep their value and their record. */
export function advance(params,u,can,state,{diffs,tags,dirs,c,step}){
 const next={u:u.slice(),m:state.m.slice(),v:state.v.slice(),t:state.t.slice()}
 params.forEach(({k,scale,lo,hi},i)=>{
  if(!can[i])return
  const suffix=k.match(/[@!#%].*$/)?.[0];let sum=0,n=0
  for(let j=0;j<diffs.length;j++)if(!suffix||tags[j].has(suffix)){sum+=diffs[j]*dirs[j][i];n++}
  if(!n)return
  const g=sum/n/(2*c),t=next.t[i]=state.t[i]+1
  const m=next.m[i]=.9*state.m[i]+.1*g,v=next.v[i]=.99*state.v[i]+.01*g*g
  if(!v)return
  const move=step*(m/(1-.9**t))/Math.sqrt(v/(1-.99**t))
  next.u[i]=Math.min(hi/scale,Math.max(lo/scale,u[i]+Math.max(-.1,Math.min(.1,move))))
 })
 return next
}
export async function scan(file,visit){
 for await(const line of createInterface({input:fs.createReadStream(file),crlfDelay:Infinity}))if(line.trim())visit(JSON.parse(line))
}
export class Tail {
 constructor(){this.q=[];this.n=0;this.total=null}
 add(w){
  if(!this.total){this.names=Object.keys(w);this.total=new Float64Array(this.names.length)}
  const row=Float64Array.from(this.names,k=>w[k]);if(!row.every(Number.isFinite))throw Error('weight set changed')
  this.q.push(row);this.n++
  const removed=this.q.length>Math.ceil(this.n/5)?this.q.shift():null
  for(let i=0;i<row.length;i++)this.total[i]+=row[i]-(removed?.[i]??0)
 }
 mean(){return Object.fromEntries(this.names.map((k,i)=>[k,+((this.total[i]/this.q.length).toFixed(10))]))}
}
export function resultAt(rows,end=rows.length){
 if(!rows[end-1]?.pilot)return rows[end-1]?.weights
 const tail=new Tail();for(let i=0;i<end;i++)tail.add(rows[i].weights)
 return tail.mean()
}
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'))
function save(p,data){fs.writeFileSync(p+'.tmp',JSON.stringify(data)+'\n');fs.renameSync(p+'.tmp',p)}
export function stagePlan(stage,gate,prior,minGames){
 // The shared weights come first and need no earlier run. Later stages freeze a reviewed parent.
 if(stage==='masked'||stage==='base')return {eligible:new Set()}
 if(gate?.version!==version||gate.reviewed!==true)throw Error('review the previous stage first')
 const need=stage==='family'?'base':stage==='seat'?'family':null
 if(!need||prior?.version!==version||prior.stage!==need||prior.steps<1||prior.gamesTotal<100000||!prior.weights||!prior.coverage||gate.confirmed?.[need]!==prior.id||!prior.id)throw Error('confirm previous stage settlement and paired wins before freeze')
 const eligible=new Set()
 if(stage==='seat'){
  if(!Number.isSafeInteger(minGames)||minGames<=0||!Array.isArray(gate.seats))throw Error('explicit coverage floor and reviewed seat shortlist required')
  for(const id of gate.seats)if(prior.coverage[id]>=minGames)eligible.add(id)
  if(!eligible.size)throw Error('no reviewed seat with enough observations; defer to learned evaluation')
 }
 return {eligible,prior}
}
/* RUN_TAG names a run. Runs with different names play different battles and try different nudges, so their results
   can be averaged; without one, two computers would replay the same run. */
export const runSalt=tag=>{let n=0;for(const c of tag||'')n=Math.imul(n^c.charCodeAt(0),16777619)+0x9E3779B1|0;return n}
/* Scenario for one fixture. Missions with a goal beyond sinking ships hold `weight` tickets each. */
export function drawScenario(seed,key,list,goals,weight){
 const tickets=list.flatMap(s=>Array(goals.has(s)?weight:1).fill(s))
 return tickets[Math.floor(seed('scen/'+key)()*tickets.length)]
}
/* An update is thousands of games. Each finished pair goes in <ledger>.step, so a run stopped halfway plays only the
   rest. Update k's weights and battles follow from the ledger, so the kept games are the ones it would play again. */
export function stepJournal(file,id){
 const have={1:{},'-1':{}}
 let lines=[]
 try{lines=fs.readFileSync(file,'utf8').split('\n')}catch{}
 const rows=[]
 for(const line of lines){try{rows.push(JSON.parse(line))}catch{break}}
 const same=rows[0]?.step===id
 if(same)for(const r of rows.slice(1))have[r.sign][r.i]=r.res
 fs.writeFileSync(file,[{step:id},...(same?rows.slice(1):[])].map(r=>JSON.stringify(r)+'\n').join(''))
 return {kept:same?rows.length-1:0,
  side:sign=>({have:have[sign],each:(i,res)=>{if(res?.played)fs.appendFileSync(file,JSON.stringify({sign,i,res})+'\n')}}),
  done:()=>fs.rmSync(file,{force:true})}
}
export async function tune({draw,start,steps,pairs,ledger,params,seed,fixtures,versus,fit,stat,gothic,mega,config,digest}){
 const e=process.env,stage=e.PILOT_STAGE||'masked',tag=e.RUN_TAG||'',salt=runSalt(tag)
 if(!Number.isSafeInteger(steps)||steps<1||!Number.isSafeInteger(pairs)||pairs<1||!ledger)throw Error('tune <steps> <pairs> <new ledger>')
 if(e.FROM||e.OPPW&&!start||e.BUILD==='1'||e.SEARCH)throw Error('use a separate pilot ledger, no build/search/legacy warm start')
 if(mega&&(!e.SNAP||e.VARIED!=='1'||fixtures('count',pairs).length!==500||steps>1000))throw Error('production needs SNAP, VARIED, 500 pairs per sign, <=1000 updates')
 const {prior,eligible}=stagePlan(stage,e.PILOT_GATE&&read(e.PILOT_GATE),e.PILOT_PARENT&&read(e.PILOT_PARENT),Number(e.PILOT_MIN_GAMES))
 const layout=digest(JSON.stringify({config,params,pairs,mega,stage,prior:prior?.id,eligible:[...eligible],version,...(tag&&{tag})}))
 if(e.PILOT_REFERENCE){
  const {reference,matchedConfig}=await import('./audit/pilotReference.mjs')
  matchedConfig(config,210);await reference(e.PILOT_REFERENCE)
  const first=JSON.parse(fs.readFileSync(e.PILOT_REFERENCE,'utf8').split('\n',1)[0])
  if(JSON.stringify(first.scenarios)!==JSON.stringify(config.scenarios)||JSON.stringify(Object.keys(first.weights))!==JSON.stringify(params.map(p=>p.k)))throw Error('changed fixture or weight catalogue')
 }
 const caps=[]
 const tail=new Tail(),coverage={...prior?.coverage};let last,games=0
 const count=s=>{for(const [id,n] of Object.entries(s))coverage[id]=(coverage[id]||0)+n}
 if(fs.existsSync(ledger))await scan(ledger,r=>{
  if(r.pilot!==version||r.layout!==layout||r.k!==tail.n||r.gamesTotal!==games+r.games||r.u.length!==params.length)throw Error('incompatible tune history; leave original intact')
  caps.push(r.skipped.length);last=r;games=r.gamesTotal;tail.add(r.weights);count(r.seatGames)
 })
 const can=params.map(p=>allowed(p.k,stage,eligible)),frozen={...start}
 /* A run killed before its first update leaves only its starting weights: the same ones may start again. */
 const begun=()=>fs.existsSync(ledger+'.opp')&&digest(JSON.stringify(read(ledger+'.opp')))!==digest(JSON.stringify(frozen))
 if(!last&&(['.checks','.result'].some(x=>fs.existsSync(ledger+x))||begun()))throw Error('orphan run sidecars')
 if(!can.some(Boolean))throw Error('stage has no active parameters')
 if(prior&&params.some(p=>!Number.isFinite(prior.weights[p.k])))throw Error('parent weight schema differs')
 const from=prior?.weights??start??{}
 let state=last?.state??freshState(params.length)
 let u=last?.u??params.map(p=>(from[p.k]??p.v0)/p.scale)
 const val=v=>Object.fromEntries(params.map(({k,scale,lo,hi},i)=>[k,!can[i]&&k in from?from[k]:+Math.min(hi,Math.max(lo,v[i]*scale)).toFixed(4)]))
 if(!last)save(ledger+'.opp',frozen)
 async function report(){
  const weights=tail.mean(),info={version,stage,steps:tail.n,tailSteps:tail.q.length,gamesTotal:games,layout,coverage,weights}
  info.id=digest(JSON.stringify(info));save(ledger+'.result',info)
  if(mega&&tail.n%10===0){const path=ledger+'.checks',n=fs.existsSync(path)?JSON.parse(fs.readFileSync(path,'utf8').trim().split('\n').at(-1)).games:0
   if(n<games)await gothic(tail.n,weights,ledger)}
  if(e.PILOT_REFERENCE&&games%10000===0){
   const {checkpoint}=await import('./audit/pilotMilestone.mjs')
   await checkpoint({config,ledger,games,layout,stage,last,tail,info,skipped:caps.slice(-5).reduce((a,b)=>a+b,0)})
  }
  if(games%10000===0)console.log('REPORT',JSON.stringify({stage,games,tail:tail.q.length,steps:tail.n,result:info.id}))
 }
 if(last)await report()
 for(let k=tail.n;k<steps;k++){
  const c=.1/(k+1)**.101,step=stepSize(k)
  // Exactly the reference draw namespace for the matched trial. Both signs
  // receive identical seeds, sides, limits, opponent schedule and fixtures.
  if(mega)console.log('STEP',k+1,'of',steps,stage,'epoch',config.epoch,config.scenarios.length,'scenarios',params.length,'weights',new Date().toISOString())
  const fx=fixtures((stage==='masked'?'sharp2m4545-':'stage-'+stage+'-')+(tag&&tag+'-')+k,pairs).map(f=>draw?{...f,only:draw(f.key)}:f)
  const dirs=fx.map((_,i)=>nudges(k,i,params.length,salt))
  // Built one at a time as games are sent out, so a full step doesn't hold 1,000 copies in memory.
  const side=sign=>j=>val(u.map((x,i)=>can[i]?x+sign*c*dirs[j][i]:x))
  const journal=stepJournal(ledger+'.step',layout+'/'+k)
  if(journal.kept)console.log('Picking up update',k+1,'with',journal.kept,'of',2*fx.length,'pairs already played')
  const plus=await versus(side(1),fx,frozen,journal.side(1)),minus=await versus(side(-1),fx,frozen,journal.side(-1))
  const {active,seats,samples,skipped,tags}=collect(plus,minus,fx)
  const diffs=samples.map(i=>fit(plus[i])-fit(minus[i]))
  const fp=stat(samples.map(i=>fit(plus[i]))).m,fm=stat(samples.map(i=>fit(minus[i]))).m,diff=stat(diffs)
  const moved=advance(params,u,can,state,{diffs,tags,dirs:samples.map(i=>dirs[i]),c,step})
  u=moved.u;state={m:moved.m,v:moved.v,t:moved.t}
  if(!u.every(Number.isFinite))throw Error('nonfinite pilot update')
  const n=4*fx.length;games+=n;count(seats)
  const row={pilot:version,layout,config,stage,...(tag&&{tag}),...(k===0?{initial:Object.fromEntries(params.map(p=>[p.k,from[p.k]??p.v0]))}:{}),k,k0:0,games:n,gamesTotal:games,trainingGames:games,scenarios:config.scenarios,winWeight:config.win,weights:val(u),u,state,fPlus:100*fp,fMinus:100*fm,diffSE:samples.length>1?100*diff.se:null,scores:[plus,minus].map(xs=>stat(samples.map(i=>xs[i].score)).m),matched:samples.length,skipped,seatGames:seats,observed:[...active].sort(),paired:digest(JSON.stringify(samples.map(i=>plus[i].played)))}
  fs.appendFileSync(ledger,JSON.stringify(row)+'\n');journal.done();last=row;caps.push(skipped.length);tail.add(row.weights);await report()
  console.log(JSON.stringify({k,games,matched:row.matched,skipped:skipped.length,observed:active.size,tail:tail.q.length}))
 }
 console.log('pilot result',ledger+'.result',tail.q.length,'of',tail.n,'steps')
}
