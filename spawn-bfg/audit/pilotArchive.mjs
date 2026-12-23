import {inventory} from '../learned/recordings.mjs'
// Bound the live archive by committed training updates. Reconstruct which
// fixture sides were scheduled for snapshotting, not which pilot played better.
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {createInterface} from 'node:readline'
import {createGunzip} from 'node:zlib'
import {schedule} from './pilotDraws.mjs'
import {matchedConfig} from './pilotReference.mjs'
import {frozenSelection} from '../learned/pairedBudget.mjs'
import {pilotIdentity} from '../learned/pilotIdentity.mjs'
function sampled(id){
 let n=2166136261
 for(const c of id)n=Math.imul(n^c.charCodeAt(0),16777619)
 return (n>>>0)%24===0
}
export async function committed(dir,prefix){
 const root=path.resolve(dir,'..'),plan=await schedule(root),anchors=new Map(),expected=new Map(),excluded=new Set(),rows=[],steps=[]
 const lines=file=>createInterface({input:fs.createReadStream(path.join(root,file)),crlfDelay:Infinity})
 for await(const line of lines('log')){
  const m=/^pair (sharp2m4545-(\d+)\/(\d+)\/[^/]+\/)0 /.exec(line)
  if(!m)continue
  if(+m[2]>=prefix)break
  const id=m[2]+'/'+m[3];if(anchors.has(id))assert.equal(anchors.get(id),m[1]);anchors.set(id,m[1])
 }
 for await(const line of lines('ledger')){
  const r=JSON.parse(line);matchedConfig(r.config,210)
  assert.equal(r.config.code,plan.code);assert.equal(r.stage,'masked');assert.equal(r.k,steps.length)
  assert.equal(r.gamesTotal,(r.k+1)*2000);assert.equal(r.matched+r.skipped.length,500)
  const entry={step:r.k+1,sampledSides:0,games:0,positions:0,normal:0,stock:0,tags:new Set()};steps.push(entry)
  const jobs=plan.fixtures(r.k,r.config.scenarios,anchors)
  for(const [i,job] of jobs.entries())for(const side of [0,1]){
   const id=job.key+'/'+side
   if(!sampled(id))continue
   if(r.skipped.includes(i)){excluded.add(id);continue}
   entry.sampledSides++
   expected.set(id,{job,entry,tags:new Set(),opponent:i%2?'stock':'normal'})
  }
  if(steps.length===prefix)break
 }
 assert.equal(steps.length,prefix)
 const firstRecording=inventory()
 let duplicates=0,quarantined=0
 for(const file of fs.readdirSync(dir).filter(f=>f.endsWith('.ndjson.gz')).sort()){
  const input=fs.createReadStream(path.join(dir,file)).pipe(createGunzip())
  for await(const line of createInterface({input,crlfDelay:Infinity})){
   const rec=JSON.parse(line),m=/^sharp2m4545-(\d+)\//.exec(rec.key)
   assert(m,rec.key);if(+m[1]>=prefix)continue
   const {side,key,teams}=pilotIdentity(rec),id=key+'/'+side
   if(excluded.has(id)){quarantined++;continue}
   const e=expected.get(id);assert(e,'unscheduled '+id)
   assert.equal(teams[side],'candidate');assert.equal(teams[1-side],e.opponent)
   assert.deepEqual(rec.draw,e.job.match.split(','))
   assert.equal(frozenSelection(rec),e.job.scenario,id)
   assert.equal(rec.scen!==e.job.scenario,plan.redirects.includes(e.job.scenario),id)
   assert(rec.snaps.every(s=>s.g.scen===rec.scen&&[0,1].includes(s.after)),id)
   const identity=JSON.stringify([rec.scen,rec.lists,rec.minds])
   e.identity??=identity;assert.equal(e.identity,identity,id)
   if(!firstRecording(rec)){duplicates++;continue}
   assert(!e.tags.has(rec.weights),'duplicate '+id);e.tags.add(rec.weights);e.entry.tags.add(rec.weights)
   e.entry.games++;e.entry.positions+=rec.snaps.length;e.entry[e.opponent]++;rows.push(rec)
  }
 }
 for(const [id,e] of expected)assert.equal(e.tags.size,2,'missing candidate version '+id)
 for(const s of steps){assert.equal(s.tags.size,2);s.tags=[...s.tags].sort();assert.equal(s.games,2*s.sampledSides)}
 return {steps,duplicates,quarantined,rows,exports:{}}
}
