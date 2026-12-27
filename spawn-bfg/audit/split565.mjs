import {readGame} from '../learned/packing.mjs'
import {mode582,axis582} from './modes582.mjs'
// Verify a completed export against the individual saved battles. Do not treat paired perturbations as independent fixtures.
import {loadAll} from '../learned/data.mjs'
import {MINDS,SCENARIOS,ruleIndex,LIST_VOCAB,LIST_FAC} from '../learned/features.mjs'
import {RULES_EPOCH} from '../learned/rules-epoch.mjs'
import {SCEN_FAM} from '../scenfam.js'
import fs from 'node:fs'
import {createGunzip} from 'node:zlib'
import {createInterface} from 'node:readline'
import assert from 'node:assert/strict'
const [src,dir]=process.argv.slice(2),D=loadAll(dir),owner=new Map,groups=new Map,policies=new Set,seen=new Set
const factions='imperial chaos orks eldar darkeldar tau necrons tyranids marines inquisition mechanicus rogue support'.split(' ');
const convoy=SCENARIOS.filter(s=>SCEN_FAM[s]?.startsWith('40'))
const initiative=!!D.meta.HOLDRULES?.length
assert.deepEqual(D.meta.HOLDRULES||[],initiative?[["a:init"]]:[])
assert.deepEqual(new Set(D.meta.HOLD),new Set(initiative?[]:convoy))
assert.equal(D.meta.skipped+(D.meta.oldRules||0),0)
let g=0,checked=0,mixed=0,empty=0,controls=0,trainShips=0,zero=0
for(const sp of ['train','val','test','holdout']){
 const a=D[sp];assert(a.n>0);assert.equal(fs.statSync((process.argv[3]||".")+"/"+sp+"/cols.u16").size,fs.statSync((process.argv[3]||'.')+'/'+sp+'/ents.f16').size)
 for(let i=0;i<a.n;i++){
  const id=a.game[i];if(!owner.has(id))owner.set(id,{sp,rows:[]});const q=owner.get(id);assert.equal(q.sp,sp);q.rows.push(i)
  assert(Number.isFinite(a.margin[i])&&a.result[i]<3)
  assert.equal(sp==='holdout',initiative?ruleIndex(a.globRow(i))===2:convoy.includes(SCENARIOS[a.scen[i]]))
  if(a.off[i]===a.off[i+1])zero++
 }
}
for(const file of fs.readdirSync(src).filter(f=>f.endsWith('.ndjson.gz')).sort()){
 const lines=createInterface({input:fs.createReadStream(src+'/'+file).pipe(createGunzip()),crlfDelay:Infinity})
 for await(const line of lines){if(!line.trim())continue;const rec=readGame(line);if(rec.key.startsWith('control922/')){controls++;continue}const mode=mode582(rec);const id=g++,key=rec.key+'/'+rec.side;assert.equal(rec.rules,RULES_EPOCH);assert(rec.minds.length===2&&rec.minds.every(m=>MINDS.includes(m)));seen.add(rec.scen);policies.add(key+'/'+rec.weights)
  if(!rec.snaps.length){empty++;assert(!owner.has(id));continue}
  const {sp,rows}=owner.get(id);if(groups.has(rec.key))assert.equal(groups.get(rec.key),sp,'same seed across splits');groups.set(rec.key,sp)
  assert.equal(rows.length,Math.min(D.meta.PER_GAME||Infinity,rec.snaps.length));const a=D[sp]
  for(const i of rows){const x=a.globRow(i);assert(x.every(Number.isFinite));assert.equal(SCENARIOS[a.scen[i]],rec.scen);axis582(x,mode);const seat=x[6]===1?0:1; // fixed attacker 0 in Sharp
   const c=SCEN_FAM[rec.scen],codes=[+c.slice(0,2),+c];for(const t of [seat,1-seat]){const id=rec.lists[t],fac=factions.indexOf(LIST_FAC[id])+1,li=LIST_VOCAB.indexOf(id);assert(fac>0&&li>0,id);codes.push(fac,li)}assert.deepEqual(a.ctxRow(i),codes,rec.key)
   assert(rec.snaps.every(s=>(s.g?.atk??1)===0));for(let j=0;j<2;j++)for(let k=0;k<=MINDS.length;k++)assert.equal(x[7+j*(MINDS.length+1)+k],Number(MINDS[k]===rec.minds[seat^j]));
   const win=/^SEAT([01]) WINS/.exec(rec.result);assert.equal(a.result[i],win?(seat===+win[1]?0:2):1);checked++;if(rec.minds[0]!==rec.minds[1])mixed++
   if(sp==='train')trainShips+=a.off[i+1]-a.off[i]
  }
 }
}
assert.equal(controls,D.meta.controls||0);assert.equal(g-empty,D.meta.usable);assert.equal(g,D.meta.games);assert.equal(checked,D.meta.positions);console.log({games:g,controls,fixtures:groups.size,policies:policies.size,scenarios:seen.size,checked,mixed,empty,zero,trainEntityRows:trainShips});if(process.env.FULL565){assert(seen.size===SCENARIOS.length&&g-empty>=20000&&policies.size>=20000)}
