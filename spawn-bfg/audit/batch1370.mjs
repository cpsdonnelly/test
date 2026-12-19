import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {fan678,zones678,cargo683} from '../fan678.js'
import {loadGame} from './loadgame.mjs'
const a=await loadGame(['newGame','G','raiders980','event976'])
async function run(n,f){try{await f();console.log(n,'passed')}catch(e){console.error(n,e.stack.slice(0,310));process.exitCode=1}}
const card=code=>fan678['fan'+code]
await run(24,()=>{const c=card(90056);assert(c.sub.includes(c.fan.rule680));assert.equal(c.limits.atk,1250);assert.equal(c.limits.def,1250)})
for(const k of [90011,90051,50011,50036])await run(k,()=>{const c=card(k);assert(c.sub.includes('Print only')&&c.sub.includes('generic trial'));assert.equal(c.limits.atk,c.limits.def)})
const c=card(30016),r=c.fan
await run('30 zones',()=>{assert(c.defMoves&&c.sub.includes('fired upon'));assert.deepEqual(zones678(r,true).map(z=>[z.x0,z.x1,z.z0,z.z1]),[[3,9,-6,-1.5],[3,9,1.5,6]])})
for(const t of [0,1]){
await run('30 convoy '+t,async()=>{globalThis.bfgBench={left:1};a.newGame();let g=a.G;g.atk=t;g.scen='fan30016';let i=0;const m=a.raiders980(()=>++i,6);assert.deepEqual(m.flights,[1,2]);assert.deepEqual(m.units.map(u=>u.ships.length),[2,3,4,1]);g.ships=Array.from({length:10},()=>({team:1-t,freight683:true,hp:1,cls:'transport'}));g.turn=2;await a.event976(1-t,5);assert.notEqual(g.event976,2);g.turn=3;await a.event976(t,5);assert.notEqual(g.event976,3);await a.event976(1-t,5);assert.equal(g.event976,3);for(let j=0;j<9;j++)g.ships[j][j<6?'escaped':'dead']=true;let p=cargo683(r,g.ships,t);assert(!p.done&&p.saved===6&&p.lost===3);g.ships[9].escaped=true;p=cargo683(r,g.ships,t);assert(p.done&&p.saved===7)})
await run('30 battle '+t,()=>{let p=spawnSync(process.execPath,['audit/batch1369.mjs','fan30016',t],{encoding:'utf8',timeout:16000});console.log(p.stdout,p.stderr.slice(-280));assert.equal(p.status,0)})}
