// Read-only diagnostics on committed training records. Never pool different rules epochs.
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {reference,matchedConfig} from './pilotReference.mjs'
import {compare} from './matchedPilot.mjs'
const analysis=fileURLToPath(new URL('./settleTest.mjs',import.meta.url))
const judge=(file,csv=false)=>execFileSync(process.execPath,[analysis,file,...(csv?['--csv']:[])],{encoding:'utf8',maxBuffer:4000000})
export async function checkpoint({config,ledger,games,layout,stage,last,tail,info,skipped}){
 if(!process.env.PILOT_REFERENCE||games%10000||!games)return
 const report='../reports/'+games+'.json'
 if(fs.existsSync(report))return
 const atomic=(file,r)=>{fs.writeFileSync(file+'.tmp',JSON.stringify(r)+'\n');fs.renameSync(file+'.tmp',file)}
 const row={games,target:2000000,stage,epoch:config.epoch,scenarios:config.scenarios.length,at:new Date().toISOString(),cappedPairs:skipped,stepScores:last.scores,tail:tail.n-tail.q.length+1,result:info.id,controls:null}
 if(games%20000===0){
  const r=JSON.parse(fs.readFileSync(ledger+'.checks','utf8').trim().split('\n').at(-1))
  if(r.games!==games)throw Error('missing Gothic controls')
  row.controls={normal:r.normal,...(r.stock?{stock:r.stock}:{}),sharp:r.sharp,capped:r.res.filter(x=>x.runaway).length}
 }
 if(games%100000===0){
  const summary=judge(ledger),csv=judge(ledger,true),file=ledger+'.settle'
  const prev=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8').trim().split('\n').at(-1)).games:0
  if(prev<games)fs.appendFileSync(file,JSON.stringify({games,epoch:config.epoch,summary,seatCounts:csv,diagnosticOnly:true})+'\n')
  row.settlement=summary.split('\n').filter(x=>/^(raw weights|seats )/.test(x))
 }
 if(stage==='masked'&&(games===100000||games===110000)){
  const ref=process.env.PILOT_REFERENCE,control=await reference(ref)
  matchedConfig(config,210)
  const r=await compare(ref,ledger,games,p=>judge(p).replace(p,'sample'))
  Object.assign(r,{control,layout,referenceEpoch:208,trialEpoch:210,warning:'Matched game counts, different rules: descriptive only. Do not attribute differences solely to training.'})
  const name='../comparison-'+games+'.json';atomic(name,r);row.comparison=name
 }
 atomic(report,row)
}
