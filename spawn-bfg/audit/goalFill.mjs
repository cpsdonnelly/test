/* Mission facts missing from old saves are worked out from the positions. Hide what the recorder wrote, fill it in, compare. */
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {brotliDecompressSync} from 'node:zlib'
import {readGame} from '../learned/packing.mjs'
import {FIELDS,ON_SHIPS,fillable,fillGoals} from '../learned/fillGoals.mjs'
const games=brotliDecompressSync(Buffer.from(readFileSync('audit/launchClash.ndjson.br.b64','utf8'),'base64')).toString().trim().split('\n').map(readGame)
const table=JSON.parse(readFileSync('learned/goalFill.json','utf8')),hidden=['rr','prog','stake','draw','verdict','marks']
assert(Object.values(table).every(v=>v.length&&v.every(f=>FIELDS.includes(f))))
const tally={}
for(const r of games){
 assert(!fillable(r));assert.equal(await fillGoals(r,[0]),r,'recorded facts are never replaced')
 if(!table[r.scen])continue
 const old={...r,snaps:r.snaps.map(s=>({...Object.fromEntries(Object.entries(s).filter(([k])=>!hidden.includes(k))),ships:s.ships.map(({ldn,way,...q})=>q)}))},at=[1,5,9],got=await fillGoals(old,at)
 assert(!('prog' in got.snaps[0]),'only the positions asked for')
 for(const k of at)if(r.snaps[k])for(const f of table[r.scen]){if(ON_SHIPS.includes(f)){r.snaps[k].ships.forEach((q,i)=>{if(q.dead||q.out||q[f]==null)return;const t=tally[f]??=[0,0],x=got.snaps[k].ships[i][f];t[1]++;t[0]+=[q[f]].flat().every((v,j)=>Math.abs(v-([x].flat()[j]??99))<=.03)});continue}
  if(r.snaps[k][f]==null||got.snaps[k][f]==null)continue
  const t=tally[f]??=[0,0],flat=x=>[x].flat(2);t[1]++;t[0]+=flat(r.snaps[k][f]).every((v,i)=>Math.abs(v-(flat(got.snaps[k][f])[i]??9))<=.03)}
}
assert(tally.prog?.[1]>20&&tally.ldn?.[1]>100);for(const [f,[ok,n]] of Object.entries(tally))assert(ok>=.95*n,f+' '+ok+' of '+n)
console.log('Old mission facts worked out:',JSON.stringify(tally));process.exit(0)
