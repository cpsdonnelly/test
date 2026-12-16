import {encode,VERSION,TRAITS,ORD_FLAGS,SALVO_KINDS,MINE_KINDS} from '../learned/features.mjs'
import {gunzipSync} from 'node:zlib'
import fs from 'node:fs'
import assert from 'node:assert/strict'
assert.equal(VERSION,11)
const fac='imperial chaos orks eldar darkeldar tau necrons tyranids marines inquisition mechanicus rogue support'.split(' '),counts=[0,0,0];let known=0,missing=0,checks=0
const dir=process.argv[2];for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.gz')))for(const l of gunzipSync(fs.readFileSync(dir+'/'+f)).toString().trim().split('\n')){const r=JSON.parse(l);for(const [j,s] of r.snaps.entries()){
 const rows=encode(r,j).ents.filter(x=>[1,2,5].includes(x[0]));let i=0
 for(const [k,group] of [s.salvos,s.waves,s.mines].entries())for(const obj of group){const row=rows[i++];counts[k]++;assert.equal(row[0],[1,2,5][k]);assert.equal(row[1],+(obj.team!==s.after));assert(Array.isArray(obj.flags));const ids=(obj.fids?.length?obj.fids:[obj.fid]).filter(v=>v!=null),sources=ids.map(id=>r.fleet[id]);if(sources.length)known++;else missing++
 const hot=(vocab,items)=>[...vocab.map(v=>+items.includes(v)),+items.some(x=>!vocab.includes(x))];let off=25
 const check=x=>{for(const v of x){assert(Math.abs(row[off++]-v)<1e-6);checks++}}
 for(let a=0;a<=fac.length;a++)check([sources.filter(x=>(fac.includes(x.fac)?fac.indexOf(x.fac):fac.length)===a).length/(sources.length||1)])
 check(hot(TRAITS,sources.flatMap(x=>x.weapons.filter(w=>k===2||w[k?'bays':'torp']).flatMap(w=>w.tr))))
 if(k===1){assert.equal(obj.saves.length,obj.fids.length);assert(obj.saves.every(x=>[0,3,4].includes(x)))}
 check([4,3].map(x=>(obj.saves||[]).filter(y=>y===x).length/8));check([(obj.used||0)/8]);check(hot(ORD_FLAGS,obj.flags));check(hot(SALVO_KINDS,k?[]:[obj.kind??'standard']));check(hot(MINE_KINDS,k===2?[obj.kind??'mines']:[]))
 }assert.equal(i,rows.length)
}}
console.log({counts,known,missing,checks});assert(checks)
