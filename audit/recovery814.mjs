// Isolated recovery suite. No writes to live saves, accounts or trophy service.
import {loadGame} from './loadgame.mjs'
import {spawnSync} from 'node:child_process'
import {mkdtempSync,readFileSync,writeFileSync,existsSync,rmSync} from 'node:fs'
import assert from 'node:assert/strict'
import {step} from '../ribbons.js'
import {medal} from '../honours.js'
import {citations} from '../citations.js'
const [,self,dir,pass]=process.argv
if(dir){
 const key=dir+'/campaign'
 globalThis.storage={async read(k){if(k==='heretek-service-v1'&&existsSync(key))return readFileSync(key)},async write(k,v){assert.equal(k,'heretek-service-v1');writeFileSync(key,v)}}
 globalThis.bfgBench={}
 const a=await loadGame('newGame G records readyLog readFailure saveService LISTS defaultBuild'.split(' '));for(let i=0;i<50&&!a.readyLog;i++)await new Promise(r=>setTimeout(r,5));assert(a.readyLog&&!a.readFailure);a.newGame();Object.assign(a.G,{scen:'fleet',atk:0,auto:false})
 if(+pass)assert.deepEqual(a.records,JSON.parse(readFileSync(dir+'/expected','utf8')))
 for(const id of Object.keys(a.LISTS)){const r=a.records[id]??={roster:a.defaultBuild(0,id,true),renown:1,turn:0,hulls:{}};r.turn++;r.renown+=2;r.pending33={options:[],queue34:[],honours:id,trial:+pass};assert.equal(r.turn,+pass+1)}
 writeFileSync(dir+'/expected',JSON.stringify(a.records));await a.saveService();console.log('process',pass,Object.keys(a.records).length,'campaigns');process.exit(0)
}
const tmp=mkdtempSync('/tmp/recovery814-');let failed=0
try{for(let i=0;i<4;i++){const p=spawnSync(process.execPath,[self,tmp,String(i)],{stdio:'inherit',timeout:30000});if(p.status!==0){failed++;break}}}finally{rmSync(tmp,{recursive:true,force:true})}
for(const name of ['admiral','magician','friend','virus'])for(const failure of ['error','lost','restart']){
 const r={flags:new Uint8Array(256),hardWins269:new Uint8Array(64),factions:Array(12).fill(0),kills:[0,0,0,0,0],buildWins:[0,0,0],wins:0,soloWins:0,duelWins:0,splitWins:true,pending:false,next:0,watch:0},jobs=new Set(),i=citations.indexOf(name);let t={player:globalThis.me={name:'audit'},ribbons:r};globalThis.having=k=>k==='ribbons'?[t]:k==='honours'?jobs:[];globalThis.time={now:42};globalThis.spawn=q=>jobs.add(q);globalThis.destroy=q=>jobs.delete(q)
 try{medal(name);step();assert.equal(r.flags[i],2);assert.equal(jobs.size,1);if(failure==='error'){Object.assign([...jobs][0].honours,{done:true,error:'offline'});step();assert.equal(r.flags[i],1)}else jobs.clear();if(failure==='restart')t={...t};else time.now+=31;step();assert.equal(jobs.size,1);const q=[...jobs][0].honours;assert.equal(q.name,name);q.done=true;step();assert.equal(r.flags[i],3);medal(name);time.now+=40;step();assert.equal(jobs.size,0);console.log('mock acknowledgement',name,failure)}catch(e){failed++;console.error(name,failure,e.message)}
}
for(const suite of ['rejoin245','backup242','resume277','duel391'])if(spawnSync(process.execPath,['audit/'+suite+'.mjs'],{stdio:'inherit',timeout:30000}).status!==0)failed++
console.log('failures',failed);if(failed)process.exitCode=1
