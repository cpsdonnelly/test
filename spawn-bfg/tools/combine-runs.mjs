// Average separate tuning runs into one set of weights.
//   node tools/combine-runs.mjs <out.json> <run1 ledger> <run2 ledger> ...
// Each run must start from the same weights with its own RUN_TAG. Runs count by games played. The report says how far
// the runs agree: where they moved the same weights the same way there is signal, near zero agreement means noise.
// The output is a set of weights, not a decision: play it against the live Hard AI before adopting anything.
import fs from 'node:fs'
import {scan,Tail} from '../pilotTune.mjs'
const [out,...files]=process.argv.slice(2)
if(!out||files.length<2)throw Error('combine-runs <out.json> <ledger> <ledger> ...')
const runs=[]
for(const file of files){
 const tail=new Tail();let last,first
 await scan(file,r=>{first??=r;last=r;tail.add(r.weights)})
 if(!last?.pilot)throw Error(file+': not a tuning ledger from this trainer')
 runs.push({file,tag:last.tag||'(none)',version:last.pilot,stage:last.stage,epoch:last.config.epoch,games:last.gamesTotal,initial:first.initial,weights:tail.mean()})
}
// a newer copy of the game can have missions, and so mission weights, that an older one lacks: only shared ones are averaged
const [a]=runs,keys=Object.keys(a.weights).filter(k=>runs.every(r=>k in r.weights))
for(const r of runs.slice(1)){
 if(r.version!==a.version||r.stage!==a.stage)throw Error(r.file+': different trainer version or stage')
 if(keys.some(k=>r.initial[k]!==a.initial[k]))throw Error(r.file+': different weights to start from')
 if(r.epoch!==a.epoch)console.log('Note: '+r.file+' played rules version '+r.epoch+', the first run '+a.epoch)
}
if(new Set(runs.map(r=>r.tag)).size<runs.length)throw Error('two runs share a seed: they played the same battles, so combining them adds nothing')
const total=runs.reduce((n,r)=>n+r.games,0),weights=Object.assign({},...runs.map(r=>r.weights),Object.fromEntries(keys.map(k=>[k,+runs.reduce((n,r)=>n+r.weights[k]*r.games/total,0).toFixed(6)])))
const moved=keys.filter(k=>runs.some(r=>r.weights[k]!==a.initial[k])),agreement=[]
for(let i=0;i<runs.length;i++)for(let j=i+1;j<runs.length;j++){
 let xy=0,xx=0,yy=0
 for(const k of moved){const s=Math.abs(a.initial[k])||1,x=(runs[i].weights[k]-a.initial[k])/s,y=(runs[j].weights[k]-a.initial[k])/s;xy+=Math.sign(x)*Math.sign(y);xx+=x?1:0;yy+=y?1:0}
 agreement.push({runs:[runs[i].tag,runs[j].tag],sameDirection:+(50+50*xy/Math.max(1,Math.min(xx,yy))).toFixed(1)})
}
fs.writeFileSync(out,JSON.stringify(weights))
console.log(JSON.stringify({games:total,runs:runs.map(r=>({tag:r.tag,games:r.games,epoch:r.epoch})),weightsMoved:moved.length,agreement},null,1))
console.log('Weights written to '+out+'. 50% same direction is what chance gives.')
