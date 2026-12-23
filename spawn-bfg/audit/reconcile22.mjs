// Read-only inventory: archive is evidence, never a second source of examples.
import fs from 'node:fs'
import {createGunzip} from 'node:zlib'
import {createInterface} from 'node:readline'
import {pilotIdentity} from '../learned/pilotIdentity.mjs'
import {receiptKey} from '../learned/pairedBudget.mjs'
import {encode} from '../learned/features.mjs'
import assert from 'node:assert/strict'
const root='../sharp210/', limit=265
const ledger=fs.readFileSync(root+'ledger','utf8').trim().split('\n').slice(0,limit).map(JSON.parse)
assert.equal(ledger.length,limit)
const seen=new Map(),archive=new Map(),steps=new Set(),seats=[0,0],roles={},lost=[],conflicts=[]
let excluded=0,duplicates=0,positions=0,partial=0,again=0,checked=0
for(const dir of ['snapAt262k','snap'])for(const f of fs.readdirSync(root+dir).filter(f=>f.endsWith('.ndjson.gz'))){
 const fd=fs.openSync(root+dir+'/'+f,'r'),end=fs.fstatSync(fd).size-1
 const input=fs.createReadStream(null,{fd,end}).pipe(createGunzip())
 for await(const line of createInterface({input})){
  const r=JSON.parse(line),step=+r.key.split('/')[0].split('-').at(-1)
  if(step>=limit)continue
  const {key,side,teams}=pilotIdentity(r),j=key.split('/'),id=[key,side,r.weights].join(':')
  assert.equal(ledger[step].k,step)
  if(ledger[step].skipped.includes(+j[1]*5+Number(j[3]))){if(dir==='snap')excluded++;continue}
  const sig=receiptKey(r)
  if(dir==='snapAt262k'){
   if(archive.has(id))assert.equal(archive.get(id),sig)
   else if(step===131)partial++
   archive.set(id,sig);continue
  }
  if(archive.has(id)&&archive.get(id)!==sig)conflicts.push(id)
  if(seen.has(id)){duplicates++;if(seen.get(id)!==sig)conflicts.push(id);if(step===131)again++;continue}
  seen.set(id,sig);steps.add(step)
  assert(/^(SEAT[01] WINS|.*STALEMATE)/.test(r.result),r.result)
  for(const [i,a] of r.snaps.entries()){
   assert([0,1].includes(a.after)&&a.g.scen===r.scen)
   const actor=1-a.after,e=encode(r,i)
   for(const b of [0,1])assert.deepEqual(e.glob.slice(7+b*3,10+b*3),teams[actor^b]==='normal'?[0,1,0]:[1,0,0])
   assert.equal(e.label.result,r.result.includes('STALEMATE')?1:r.result.startsWith('SEAT'+actor+' WINS')?0:2)
   positions++;seats[side]++;const role=teams[actor];roles[role]=(roles[role]||0)+1
  }
 }
}
for(const id of archive.keys())if(!seen.has(id))lost.push(id)
console.log({steps:steps.size,records:seen.size,positions,seats,roles,duplicates,excluded,archive:archive.size,partial,again,lost:lost.length,conflicts:conflicts.length})
assert.equal(steps.size,limit);assert.equal(conflicts.length+lost.length,0)
