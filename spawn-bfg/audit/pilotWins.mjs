// Confirmation is independent of training and the pooled VP-based progress command.
// Keep one matched observation per seed, in exactly the requested seat.
import fs from 'node:fs'
import {Tail,scan,version} from '../pilotTune.mjs'
import {reference,matchedConfig} from './pilotReference.mjs'
export function pairedWins(pairs){
 let both=0,oldOnly=0,newOnly=0,neither=0
 for(const [a,b] of pairs){
  if(![a,b].every(v=>[0,.5,1].includes(v)))throw Error('invalid single-game result')
  if(a===1){if(b===1)both++;else oldOnly++}else if(b===1)newOnly++;else neither++
 }
 const n=pairs.length,d=oldOnly+newOnly,k=Math.min(oldOnly,newOnly)
 // Two-sided exact paired binomial test on discordant wins. Sum in log space.
 let log=-d*Math.LN2,sum=0
 for(let i=0;i<=k;i++){sum+=Math.exp(log);if(i<k)log+=Math.log(d-i)-Math.log(i+1)}
 return {n,both,oldOnly,newOnly,neither,oldWins:oldOnly+both,newWins:newOnly+both,delta:n?(newOnly-oldOnly)/n:null,p:d?Math.min(1,2*sum):null,informative:d,automaticRetirement:false}
}
export async function checkpoints(ledger,to,params,config){
 if(!Number.isSafeInteger(to)||to<100000||to%2000)throw Error('choose a saved 2k step at or after 100k')
 const t=new Tail(),defaults=Object.fromEntries(params.map(p=>[p.k,p.v0]))
 const from=to-100000;let old=from?null:defaults,now,layout,stage,legacy=false,step=0
 await scan(ledger,r=>{
  if(now)return
  if(r.k!==step++||r.games!==2000||r.gamesTotal!==step*2000||Object.keys(r.weights).length!==params.length||params.some(p=>!Number.isFinite(r.weights[p.k])))throw Error('incomplete history')
  if(step===1){legacy=!r.pilot;layout=r.layout;stage=r.stage}
  if(legacy){if(r.pilot||to!==110000)throw Error('only pinned reference 110k supported')}
  else {
   if(!layout||r.layout!==layout||r.stage!==stage||r.pilot!==version||JSON.stringify(r.config)!==JSON.stringify(config))throw Error('pilot execution context differs')
   if(!from){if(!r.initial)throw Error('missing frozen starting weights');old=r.initial}
   t.add(r.weights)
  }
  if(r.gamesTotal===from)old=legacy?r.weights:t.mean()
  if(r.gamesTotal===to)now=legacy?r.weights:t.mean()
 })
 if(!old||!now||params.some(p=>!Number.isFinite(old[p.k])))throw Error('missing comparison checkpoints')
 if(legacy){matchedConfig(config);await reference(ledger)}
 return {old,now,from,to,stage:stage||'reference',layout:layout||'reference110k'}
}
export async function confirm({args,params,config,lists,factions,run,seed,digest}){
 const [ledger,end,seat,count,out]=args,[only,role,fac,...rest]=(seat||'').split(':'),attempts=Number(count)
 if(rest.length||!['a','d'].includes(role)||!fac||!config.scenarios.includes(only)||!out||!Number.isSafeInteger(attempts)||attempts<=0||fs.existsSync(out))throw Error('pilot-wins LEDGER TO scenario:a|d:faction ATTEMPTS NEW_REPORT')
 const own=lists.filter(k=>factions[k]===fac)
 if(!own.length)throw Error('no legal faction lists')
 const cp=await checkpoints(ledger,Number(end),params,config)
 const id=digest(JSON.stringify([cp.layout,cp.from,cp.to,seat,cp.old,cp.now]))
 const pairs=[],evidence=[],skipped={capped:0,reassigned:0,mismatch:0}
 for(let start=0;start<attempts;start+=12){
  const jobs=[]
  for(let i=start;i<Math.min(attempts,start+12);i++){
   const key='confirm/'+id+'/'+i,r=seed(key),pick=a=>a[Math.floor(r()*a.length)],side=role==='a'?0:1
   const ids=[pick(lists),pick(lists)];ids[side]=pick(own)
   const fixture={only,key,match:ids.join(','),pilot:true,seat922:side,minds:['sharp',i%2?'sharp':'heur'],opp:{},varied:true}
   for(const weights of [cp.old,cp.now])jobs.push({...fixture,weights})
  }
  const res=await run(jobs)
  for(let i=0;i<jobs.length;i+=2){
   const a=res[i],b=res[i+1],o=a.played?.[0],j=jobs[i]
   if(a.runaway||b.runaway){skipped.capped++;continue}
   if(!o||a.played.length!==1||JSON.stringify(a.played)!==JSON.stringify(b.played)||o.side!==j.seat922||o.key!==j.key||o.match!==j.match){skipped.mismatch++;continue}
   if(o.scenario!==only||o.role!==role||o.own!==fac){skipped.reassigned++;continue}
   pairs.push([a.score,b.score]);evidence.push({played:o,opponent:j.minds[1],before:a.score,after:b.score})
  }
 }
 const report={id,seat,from:cp.from,to:cp.to,layout:cp.layout,stage:cp.stage,attempts,skipped,...pairedWins(pairs),evidence}
 fs.writeFileSync(out,JSON.stringify(report)+'\n',{flag:'wx'})
 console.log(JSON.stringify({...report,evidence:undefined}))
 return report
}
