// No training or amendment of archived records. Reproduce the seed and
// candidate seat with stock piloting, compare rosters, not combat outcomes.
import {readGame} from '../learned/packing.mjs'
import assert from 'node:assert/strict'
import {Worker} from 'node:worker_threads'
import {once} from 'node:events'
import fs from 'node:fs'
import os from 'node:os'
import {createInterface} from 'node:readline'
import {createGunzip} from 'node:zlib'
import {pairedBudget,withinLimits,frozenSelection,handoff} from '../learned/pairedBudget.mjs'
import {pilotIdentity} from '../learned/pilotIdentity.mjs'
const ids=new Map([
 ['sharp2m4545-5/82/hivefleet,gestating/1','fan10216'],
 ['sharp2m4545-5/18/corsair,kororvesh/0','fan10211'],
 ['sharp2m4545-6/67/harvest,banisher/2','fan50501']
])
async function* read(dir){
 for(const file of fs.readdirSync(dir).filter(f=>f.endsWith('.ndjson.gz'))){
  const input=fs.createReadStream(dir+'/'+file).pipe(createGunzip())
  for await(const line of createInterface({input,crlfDelay:Infinity})){
   const r=readGame(line);if(ids.has(r.key))yield r
  }
 }
}
const all=process.argv[4]?JSON.parse(fs.readFileSync(process.argv[4],'utf8')).budgetHolds:null
if(all){
 ids.clear()
 for(const h of all)if(h.selected!==h.played)ids.set(h.key,h.selected)
}
const originals=[]
for await(const r of read(process.argv[2]+'/snap')){
 pilotIdentity(r);assert(handoff(r));originals.push(r)
}
assert.equal(originals.length,all?all.filter(h=>h.selected!==h.played).length:6)
const temp=fs.mkdtempSync(os.tmpdir()+'/chapter-budget-')
const worker=new Worker(new URL('../sharpbench.mjs',import.meta.url),{env:{SCENS:'all',MATCHES:'random:100',WINW:'3',SHARP922:'1',VARIED:'1',OPP:'mix',NO_CHECKS:'1',SNAP:temp,SNAPRATE:'1'}})
const roster=r=>r.snaps[0].ships.map(s=>[s.team,s.cls,r.fleet[s.id].pts]).sort()
const result=[]
try{
 for(const [key,selected] of ids)for(const side of new Set(originals.filter(r=>r.key===key).map(r=>r.side))){
  const pair=originals.filter(r=>r.key===key&&r.side===side),r=pair[0];assert.equal(frozenSelection(r),selected);assert.equal(pair.length,2);assert.notEqual(r.weights,pair[1].weights)
  const promise=once(worker,'message');worker.postMessage({key,match:key.split('/')[2],seat922:r.side,minds:['sharp',r.minds[1-r.side]],varied:true,opp:{},pilot:true})
  const [reply]=await promise;if(reply.error)throw Error(reply.error)
  assert.equal(reply.played[0].scenario,r.scen)
  const records=[];for await(const t of read(temp))if(t.key===key&&t.side===r.side)records.push(t)
  assert.equal(records.length,1);const t=records[0]
  const report={key,side,selected,oldWithin:withinLimits(r),samePrice:JSON.stringify(r.muster)===JSON.stringify(t.muster),played:t.scen,original:r.muster,chapter:t.muster,caps:t.caps,ships:t.snaps[0].ships.length,within:pairedBudget(t)}
  console.log(report)
  assert.equal(t.selected,selected)
  for(const o of pair){
   assert.deepEqual(o.muster,r.muster);assert.equal(t.scen,o.scen);assert.deepEqual(t.lists,o.lists);assert.deepEqual(t.caps,o.caps)
   assert.deepEqual(roster(t),roster(o));assert.deepEqual(t.draw,o.draw)
  }
  assert(pairedBudget(t));result.push(report)
 }
 assert.equal(result.length*2,originals.length);console.log('matched archived hull rosters',originals.length)
 if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(result,null,2)+'\n',{flag:'wx'})
}finally{await worker.terminate();fs.rmSync(temp,{force:true,recursive:true})}
