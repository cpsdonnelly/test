import assert from 'node:assert/strict'
import {pairedWins,confirm} from './pilotWins.mjs'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {version} from '../pilotTune.mjs'
const close=(v,w)=>assert(Math.abs(v-w)<1e-9)
close(pairedWins(Array(6).fill([1,0])).p,1/32)
close(pairedWins([[1,0],[0,1]]).p,1)
assert.equal(pairedWins([]).p,null);assert.equal(pairedWins([[1,1],[0,0]]).p,null)
assert.throws(()=>pairedWins([[1,.2]]))
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'seat-win-'))
try{
 const file=dir+'/mock',out=file+'.wins',config={scenarios:['fleet']}
 for(let k=0;k<55;k++)fs.appendFileSync(file,JSON.stringify({k,config,pilot:version,layout:'test',stage:'family',initial:{x:10},gamesTotal:(k+1)*2000,games:2000,weights:{x:k}})+'\n')
 const run=async jobs=>jobs.map((j,i)=>{assert.equal(j.seat922,1);assert.equal(j.weights.x,i%2?49:4);return {score:i%2,runaway:i===2,played:[{own:i===4||i===5?'wrong':'chaos',key:j.key,match:j.match,scenario:'fleet',role:i===7?'a':'d',side:1}]}})
 const opts={args:[file,'110000','fleet:d:chaos','5',out],params:[{k:'x'}],config,lists:['incursion'],factions:{incursion:'chaos'},run,seed:()=>()=>0,digest:()=> 'test'}
 const r=await confirm(opts);assert.equal(r.n,2);assert.equal(r.newWins,2);assert.deepEqual(r.skipped,{capped:1,reassigned:1,mismatch:1});await assert.rejects(confirm(opts))
}finally{fs.rmSync(dir,{recursive:true,force:true})}
