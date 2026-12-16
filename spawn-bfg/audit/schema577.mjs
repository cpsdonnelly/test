// Validation on one isolated study, no mutations to game or records. Probe labels even if every pilot is Normal.
import {encode,MINDS,SCENARIOS} from '../learned/features.mjs'
import fs from 'node:fs';import {gunzipSync} from 'node:zlib';import assert from 'node:assert/strict'
const dir=process.argv[2],epochs=new Set,scens=new Set,distinct=new Set;let n=0,g=0,mixed=0,hit=0
for(const f of fs.readdirSync(dir).filter(k=>k.endsWith('.gz')))for(const line of gunzipSync(fs.readFileSync(dir+'/'+f)).toString().split('\n').filter(Boolean)){
 const rec=JSON.parse(line);g++;assert(rec.bench===575);epochs.add(rec.rules);scens.add(rec.scen);distinct.add(rec.key);assert(SCENARIOS.includes(rec.scen));assert(rec.minds.length===2&&rec.minds.every(p=>MINDS.includes(p)))
 for(let k=0;k<rec.snaps.length;k++){
 const s=rec.snaps[k],q=encode(rec,k);assert(q.glob.every(Number.isFinite));const offset=q.glob.length-2*(MINDS.length+1),next=1-s.after
 for(let i of [0,1])for(let j=0;j<=MINDS.length;j++)assert.equal(q.glob[offset+i*(MINDS.length+1)+j],Number(MINDS[j]===rec.minds[next^i]));assert(q.ents.length>=s.ships.filter(u=>!u.dead&&!u.out).length);n++;if(rec.minds[0]!==rec.minds[1])mixed++;if(rec.scen==='iyanden')hit++
 }}
assert(n&&epochs.size===1);console.log({epochs:[...epochs],games:g,scenarios:scens.size,fixtures:distinct.size,n,mixed,hit})
