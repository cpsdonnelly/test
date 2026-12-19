import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {Tail,version,collect,advance,allowed,stagePlan,resultAt} from '../pilotTune.mjs'
import {compare} from './matchedPilot.mjs'
const obs={scenario:'fleet',role:'a',own:'imperial',enemy:'chaos',list:'gothic',other:'incursion',rules:['a:std'],key:'s',match:'a,b',side:0}
const pair={played:[obs,{...obs,role:'d',side:1,own:'chaos',enemy:'imperial',list:'incursion',other:'gothic'}]}
const fx=[{key:'s',match:'a,b'}],{active,seats}=collect([pair],[pair],fx)
assert.deepEqual(seats,{'fleet:a':2,'fleet:d':2})
assert.throws(()=>collect([pair],[{played:[obs,obs]}],fx));assert.throws(()=>collect([pair],[{runaway:1}],fx))
const yes=['risk','wear_car','risk@imperial','wear!chaos','wear@Lgothic','lead!Lincursion','goal#fleet:a','bold#F10:d','risk#S100:a','risk%a:std']
const no=['risk@tau','risk!tau','risk@Lbastion','risk!Lharvest','risk#clash:a','risk#F30:d','risk#S200:d','risk%a:bag']
const params=[...yes,...no].map(k=>({k,lo:-1,hi:1,scale:1})),u=params.map(()=>.2)
for(const stage of ['masked','base','family','seat']){
 const can=params.map(p=>allowed(p.k,stage,new Set(['fleet:a'])))
 const moved=advance(params,u,can,active,u.map(()=>1),.05).flatMap((x,i)=>x===.2?[]:[params[i].k])
 assert.deepEqual(moved,stage==='masked'?yes:stage==='base'?yes.slice(0,4):stage==='family'?yes.slice(7,9):[yes[6]])
}
const t=new Tail();for(let i=1;i<=200;i++){t.add({x:i});assert.equal(t.mean().x,i-(Math.ceil(i/5)-1)/2)}
assert.throws(()=>stagePlan('base'))
const gate={reference:'r',masked:'m',tail:'t',version,games:110000,reviewed:true,confirmed:{family:'parent'},seats:['fleet:a','fleet:d']}
const prior={id:'parent',version,stage:'family',steps:50,gamesTotal:100000,weights:{},coverage:{'fleet:a':99,'fleet:d':100}}
assert.throws(()=>stagePlan('seat',gate,prior));assert.deepEqual([...stagePlan('seat',gate,prior,100).eligible],['fleet:d'])
assert.throws(()=>stagePlan('family',gate,prior))
const root=fs.mkdtempSync(path.join(os.tmpdir(),'pilot-check-'))
try{
 const trial=root+'/trial',ref=root+'/ref',fake=root+'/fake'
 for(let i=0;i<55;i++){
  const row={k:i,games:2000,gamesTotal:(i+1)*2000,winWeight:3,scenarios:['fleet'],weights:{risk:i}}
  fs.appendFileSync(ref,JSON.stringify(row)+'\n');fs.appendFileSync(fake,JSON.stringify({...row,pilot:version,stage:'masked',paired:'ok',matched:500,skipped:[]})+'\n')
 }
 const out=await compare(ref,fake,110000,p=>JSON.parse(fs.readFileSync(p,'utf8').trim().split('\n').at(-1)).weights.risk)
 assert.equal(out.tail,49);assert.equal(out.masked,54);assert.equal(out.reviewed,false);assert.equal(out.pairs,27500)
 await assert.rejects(compare(ref,fake,112000,()=>{}))
 const env={PATH:process.env.PATH,NO_CHECKS:'1',WORKERS:'1',SCENS:'fleet raid',MATCHES:'gothic,incursion',WINW:'3',MODES:'std bag',SNAP:root+'/snaps',SNAPRATE:'1'}
 const run=n=>execFileSync(process.execPath,['sharpbench.mjs','tune',String(n),'1',trial],{env,encoding:'utf8',maxBuffer:8000000})
 run(1);const saved=fs.readFileSync(trial,'utf8');run(6)
 const text=fs.readFileSync(trial,'utf8');assert(text.startsWith(saved))
 const rows=text.trim().split('\n').map(JSON.parse),res=JSON.parse(fs.readFileSync(trial+'.result'))
 assert.equal(rows.length,6);assert.equal(res.gamesTotal,24);assert.equal(res.tailSteps,2);assert.deepEqual(res.weights,resultAt(rows))
 assert(fs.readdirSync(root+'/snaps').length>0)
 let idle=0,changes=0
 for(const [i,row] of rows.entries()){
  assert.equal(row.matched,1);assert.equal(row.skipped.length,0);assert.equal(Object.values(row.seatGames).reduce((s,n)=>s+n),4)
  for(const [k,v] of Object.entries(row.weights)){
   const suffix=k.match(/[@!#%].*$/)?.[0];if(!suffix)continue
   const old=rows[i-1]?.weights[k]??0
   if(!row.observed.includes(suffix)){assert.equal(v,old,k);idle++}else if(old!==v)changes++
  }
 }
 assert(idle>0&&changes>0)
 console.log('pilot guards, masks, stages, comparison, resume and snapshots passed; 24 simulated games;',idle,'unplayed offsets unchanged;',changes,'active changes')
}finally{fs.rmSync(root,{recursive:true,force:true})}
