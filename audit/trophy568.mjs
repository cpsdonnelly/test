import fs from 'node:fs';import assert from 'node:assert/strict'
import {showCabinet,cabinet} from '../cabinet.js'
import {citations,scenarios} from '../citations.js'
import {awards} from '../medallist.js'
import {step} from '../ribbons.js'
import {solo,count269} from '../honours.js'
const config=fs.readFileSync('world.config.yaml','utf8').split('achievements:\n')[1].split('\ncover:')[0],keys=[...config.matchAll(/^  (\w+):/gm)].map(m=>m[1]);assert.equal(keys.length,46);assert(!config.includes('Beat the machine in')&&!keys.some(k=>k.startsWith('ai_')));assert(config.includes(awards.magician[1]));assert(keys.every(k=>awards[k]))
const r={flags:new Uint8Array(256),hardWins269:new Uint8Array(64),factions:Array(12).fill(0),kills:[0,0,0,0,0],buildWins:[0,0,0],wins:0,soloWins:0,duelWins:0,splitWins:true,pending:true,next:0,watch:0},t={player:globalThis.me={name:'bench'},ribbons:r},jobs=[];globalThis.having=k=>k==='ribbons'?[t]:k==='honours'?jobs:[];globalThis.time={now:42};globalThis.canvas={width:390,height:699};globalThis.spawn=a=>jobs.push(a);globalThis.destroy=x=>jobs.splice(jobs.indexOf(x),1)
for(const [i,key] of scenarios.entries())r.flags[citations.indexOf('ai_'+key)]=1+i%3;step();assert.equal(count269(r,false),33);assert.equal(jobs[0].honours.name,'conquer');jobs[0].honours.done=true;time.now+=32;step();assert(!jobs.length);assert(scenarios.every(s=>r.flags[citations.indexOf('ai_'+s)]===3));r.flags.fill(0);solo({result:'VICTORY',scen:'gauntlet',hard193:true},{},3,1,false);assert.equal(count269(r,false),1);assert.equal(count269(r,true),1);time.now+=32;step();assert.equal(jobs.length,0)
function frame(btn){const out={};cabinet((id,txt)=>{out[id]=txt;return id===btn});return out}
showCabinet(0);const shown=[];for(let i=0;i<6;i++){const q=frame();assert.match(q.register,/46 earned/);const pages=Number(q.caseClose.split('/ ')[1]);assert(pages>=1);for(let j=0;j<pages;j++){const p=frame('sheet1');for(const k in p)if(k.startsWith('name'))shown.push(p[k])}frame('category1')}
assert.deepEqual(shown.sort(),keys.map(k=>awards[k][0]).sort());showCabinet(1);assert.equal(frame().chapter,'Scenarios');console.log('46 trophies, 6 nonempty categories; 33 win records and queued legacy flags preserved without scenario submissions')
