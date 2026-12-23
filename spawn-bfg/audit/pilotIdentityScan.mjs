// Stream historical samples. Do not alter the run, export records or infer missing log anchors.
import fs from 'node:fs'
import {createGunzip} from 'node:zlib'
import {createInterface} from 'node:readline'
import {pilotIdentity} from '../learned/pilotIdentity.mjs'
import {receiptKey} from '../learned/pairedBudget.mjs'
import {encode} from '../learned/features.mjs'
import assert from 'node:assert/strict'
const root='../sharp210/',limit=Number(process.argv[2]||100)
const ledger=fs.readFileSync(root+'ledger','utf8').trim().split('\n').slice(0,limit).map(JSON.parse)
assert.equal(ledger.length,limit)
const seen=new Map(),steps=new Set(),seats=[0,0]
let excluded=0,duplicates=0,changed=0,positions=0,checked=0
for(const f of fs.readdirSync(root+'snap').filter(f=>f.endsWith('.ndjson.gz'))){
 const input=fs.createReadStream(root+'snap/'+f).pipe(createGunzip())
 for await(const line of createInterface({input})){ 
  const r=JSON.parse(line),step=+r.key.split('/')[0].split('-').at(-1)
  if(step>=limit)continue
  const {key,side,teams}=pilotIdentity(r),j=key.split('/'),id=[key,side,r.weights].join(':')
  assert.equal(ledger[step].k,step)
  if(ledger[step].skipped.includes(+j[1]*5+Number(j[3]))){excluded++;continue}
  const signature=receiptKey(r),repeat=seen.has(id)
  if(repeat){duplicates++;if(seen.get(id)!==signature)changed++}
  else {seen.set(id,signature);steps.add(step)}
  for(const [i,a] of r.snaps.entries()){
   assert([0,1].includes(a.after)&&a.g.scen===r.scen)
   const actor=1-a.after,e=encode(r,i)
   for(const b of [0,1])assert.deepEqual(e.glob.slice(7+b*3,10+b*3),teams[actor^b]==='normal'?[0,1,0]:[1,0,0])
   assert.equal(e.label.result,r.result.includes('STALEMATE')?1:r.result.startsWith('SEAT'+actor+' WINS')?0:2)
   checked++;if(!repeat){positions++;seats[side]++}
  }
 }
}
console.log({steps:steps.size,records:seen.size,positions,seats,checked,duplicates,changed,excluded})
assert.equal(steps.size,limit);assert.equal(changed,0)
