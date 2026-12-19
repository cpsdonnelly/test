// Supplemental readout for the masked Sharp run. Does not modify the pinned
// Claude comparison, weights, draw schedule or retirement state.
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {SCEN_FAM} from '../scenfam.js'
import {version} from '../pilotTune.mjs'
import {reference} from './pilotReference.mjs'
import {createInterface} from 'node:readline'

// Neutral profile: project only the dimensions fixed by scenario, role and
// faction. No invented enemy/list/fleet composition. See W0 and SHARP_SIGNED.
export function projection(name,scenario,role,faction){
 const fam=SCEN_FAM[scenario],suffix=':'+role
 const offsets=[name+'#'+scenario+suffix,name+'@'+faction]
 if(fam)offsets.push(name+'#F'+fam.slice(0,2)+suffix,name+'#S'+fam+suffix)
 const additive=name==='bold'||name==='dfire'
 return w=>{
  const x=offsets.reduce((s,k)=>s+w[k],0)
  const value=additive?w[name]+x:Math.max(0,w[name]*Math.exp(x))
  if(!Number.isFinite(value))throw Error('incomplete seat '+offsets.join(','))
  return value
 }
}
// Each saved step is 2k games. Pair the two horizons at the same endpoints.
// The mean squares include drift. Overlapping endpoints are NOT independent.
// For the last 100k report least-squares movement and one-step noise;
// absence of variation is not evidence of statistical convergence.
export function movement(values){
 if(values.length<51||!values.every(Number.isFinite))throw Error('need a complete 100k window')
 const w=values.slice(-51),changes=w.slice(1).map((v,i)=>v-w[i]),net=w[50]-w[0]
 const noise=Math.sqrt(changes.reduce((s,d)=>s+(d-net/50)**2,0)/49)
 const slope=w.reduce((s,v,i)=>s+(i-25)*(v-w[0]),0)/11050
 let long=0,short=0
 for(let i=50;i<values.length;i++){
  long+=(values[i]-values[i-50])**2
  short+=(values[i]-values[i-25])**2
 }
 const endpoints=values.length-50,trend=slope*50
 return {net,noise,trend,meanStepT:noise>0?net/(Math.sqrt(50)*noise):null,
  ms100:long/endpoints,ms50:short/endpoints,ratio:short>0?long/short:null,
  endpoints,unchangedSinceStart:values.every(v=>v===values[0]),flatWindow:w.every(v=>v===w[0])}
}
export async function history(file,end,legacy){
 if(!Number.isSafeInteger(end)||end<100000||end%2000)throw Error('select a committed 2k endpoint >=100k')
 if(legacy){if(end>110000)throw Error('outside reference');await reference(file)}
 const rows=[];let config,layout,keys
 for await(const line of createInterface({input:fs.createReadStream(file),crlfDelay:Infinity})){
  const r=JSON.parse(line),k=rows.length
  if(r.k!==k||r.games!==2000||r.gamesTotal!==(k+1)*2000||!r.weights)throw Error('ledger gap at '+k)
  if(!legacy){
   config??=JSON.stringify(r.config);layout??=r.layout
   if(r.pilot!==version||r.config?.epoch!==210||r.stage!=='masked'||!r.paired||!layout||layout!==r.layout||config!==JSON.stringify(r.config)||r.matched+r.skipped.length!==500)throw Error('unexpected training context')
   if(!k&&!r.initial)throw Error('missing starting weights')
  }
  keys??=Object.keys(r.weights)
  if(keys.length!==Object.keys(r.weights).length||keys.some(n=>!Number.isFinite(r.weights[n])))throw Error('inconsistent weights')
  rows.push(r)
  if(r.gamesTotal===end)break
 }
 if(rows.at(-1)?.gamesTotal!==end)throw Error('not committed yet')
 return rows
}
export async function report(file,end,out,legacy=false){
 const rows=await history(file,end,legacy),weights=rows.map(r=>r.weights)
 if(!legacy)weights.unshift(rows[0].initial)
 const keys=Object.keys(weights.at(-1)),bases=keys.filter(n=>!/[#@!%_]/.test(n))
 const factions=[...new Set(keys.flatMap(n=>n.match(/@([a-z][a-z0-9]*)$/i)?.slice(1)||[]).filter(n=>!n.startsWith('L')))]
 const scenarios=rows[0].scenarios
 if(scenarios.length!==209||factions.length!==12||bases.length!==28)throw Error('unrecognised seat schema')
 if(weights.length<51)throw Error('no saved step zero on legacy reference: first full window ends at 102k')
 const metadata={games:end,epoch:legacy?208:210,layout:rows[0].layout||'reference',firstGame:legacy?2000:0,from:end-100000,endpoints:weights.length-50,independentWindows:Math.floor((weights.length-1)/50),diagnosticOnly:true,retired:[],seats:0,series:0,unchanged:0,flatWindows:0,withFamily:0}
 const fd=fs.openSync(out,'wx');let buf=''
 try{
  for(const s of scenarios)for(const role of ['a','d'])for(const fac of factions){
   const seat=`${s}:${role}:${fac}`,data={}
   for(const b of bases){
    const m=movement(weights.map(projection(b,s,role,fac)))
    data[b]=m;metadata.series++;metadata.unchanged+=+m.unchangedSinceStart;metadata.flatWindows+=+m.flatWindow
   }
   metadata.seats++;if(SCEN_FAM[s])metadata.withFamily++
   buf+=JSON.stringify({seat,data})+'\n'
   if(buf.length>=262144){fs.writeFileSync(fd,buf);buf=''}
  }
  fs.writeFileSync(fd,buf+JSON.stringify({metadata})+'\n')
 }finally{fs.closeSync(fd)}
 return metadata
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const [file,to,out,mode]=process.argv.slice(2)
 if(!out||(mode&&mode!=='--reference'))throw Error('LEDGER END NEW_FILE [--reference]')
 console.log(JSON.stringify(await report(file,Number(to),out,mode==='--reference')))
}
