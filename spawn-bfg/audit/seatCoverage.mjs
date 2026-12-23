// Sampled musters are not training coverage. A second sign on the same
// fixture is not an independent encounter. Confirm substitutions separately
// with a read-only seeded replay in the pinned game's own bench worker.
import fs from 'node:fs'
import {createGunzip} from 'node:zlib'
import {createInterface} from 'node:readline'
import {Worker} from 'node:worker_threads'
import {once} from 'node:events'
import {resolve} from 'node:path'
import {pilotIdentity} from '../learned/pilotIdentity.mjs'
import assert from 'node:assert/strict'
const [root,output]=process.argv.slice(2)
if(!root||!output||fs.existsSync(output))throw Error('pass frozen trainer folder and new report name')
const out=resolve(output),run=resolve(root),sample=new Map()
let records=0,noPosition=0
for(const f of fs.readdirSync(run+'/snap').filter(f=>f.endsWith('.ndjson.gz')).sort()){
 const input=fs.createReadStream(run+'/snap/'+f).pipe(createGunzip())
 for await(const line of createInterface({input,crlfDelay:Infinity})){
  const r=JSON.parse(line);if(!r.key.startsWith('sharp2m4545-0/'))continue
  const {side,key}=pilotIdentity(r),match=key.split('/')[2]
  records++
  if(!r.snaps.length){noPosition++;continue}
  const atk=r.snaps[0].g.atk
  assert([0,1].includes(atk)&&r.snaps.every(s=>s.g.atk===atk&&s.g.scen===r.scen))
  const id=key+'/'+side,entry={key,match,side,role:atk===side?'a':'d',scenario:r.scen,draw:r.draw[side],list:r.lists[side],opponent:r.minds[1-side]}
  if(sample.has(id))assert.deepEqual(sample.get(id),entry)
  else sample.set(id,entry)
 }
}
assert(sample.size>0)
process.chdir(run+'/src')
const worker=new Worker(resolve('sharpbench.mjs'),{env:{SCENS:'all',MATCHES:'random:100',WINW:'3',SHARP922:'1',VARIED:'1',OPP:'mix',NO_CHECKS:'1'}})
async function ask(msg){
 const result=once(worker,'message');worker.postMessage(msg);const [r]=await result
 if(r.error)throw Error(r.error);return r
}
const guard=setTimeout(()=>{worker.terminate();throw Error('coverage timeout')},95000)
try{
 const {factions}=await ask({match:'?factions',key:'',minds:[]})
 const entries=[...sample.values()],seats=new Set(),confirmed=[]
 for(const e of entries){
  const {key,side,match,opponent}=e
  e.requested=factions[e.draw];e.fielded=factions[e.list]
  assert(e.requested&&e.fielded)
  seats.add(`${e.scenario}:${e.role}:${e.fielded}`)
  if(e.draw===e.list)continue
  // Stock controls only: compare identities, never use the result as a
  // training game or as evidence of candidate strength.
  const replay=await ask({key,side,match,seat922:side,minds:['sharp',opponent],varied:true,opp:{},pilot:true})
  const o=replay.played?.[0]
  assert(o&&o.key===key&&o.side===side&&o.scenario===e.scenario&&o.role===e.role)
  confirmed.push({key,role:o.role,scenario:o.scenario,requested:e.requested,recorded:e.fielded,observed:o.own,exact:o.own===e.fielded&&o.list===e.list})
 }
 const summary={records,noPosition,distinctFixtures:entries.length,distinctListSeats:seats.size,listChanges:confirmed.length,factionChanges:confirmed.filter(e=>e.requested!==e.recorded).length,replayMatched:confirmed.filter(e=>e.exact).length}
 fs.writeFileSync(out,JSON.stringify({summary,confirmed,entries},null,2),{flag:'wx'})
 console.log(summary,confirmed);assert.equal(summary.replayMatched,summary.listChanges)
}finally{clearTimeout(guard);await worker.terminate()}
