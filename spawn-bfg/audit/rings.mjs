import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import {sheetResult} from '../sheetGoals.js'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','hiddenGuns','ringSetup','preyReveal','POINTS','ringDice','defend'])
for(const atk of [0,1])for(const scen of ['fan50036','fan50116','fan50026','fan70106']){
 a.newGame();const g=a.G;Object.assign(g,{scen,atk,auto:true,turn:1,phase:'enemy',terrain:[],ships:[],units:[],fleets:[{list:'gothic'},{list:'gothic'}],cmd:[null,null]})
 if(scen==='fan50036'||scen==='fan50116'){
 await a.ringSetup(()=>1);assert(g.ringHub.dockStation);assert.equal(g.ringHub.x,0);assert.equal(g.ships.length,scen==='fan50036'?6:4)
 if(scen==='fan50116'){assert.equal(g.ringHub.unit.ships.length,4);for(const dead of [false,true]){g.ringHub.dead=dead;assert.equal(sheetResult({code:'50116'},g,atk),dead?atk:1-atk)}}
 }else{const h={contacts:[]};await a.hiddenGuns(h,()=>6);assert.equal(h.contacts.length,2);for(const c of h.contacts){assert(c.ss[0].off);assert(a.preyReveal(c));assert(!c.ss[0].off)}}
 console.log(atk,scen,'ok')
}

for(const atk of [0,1]){
 a.newGame();const g=a.G;Object.assign(g,{scen:'fan50116',atk,auto:true,turn:1,actor:atk,phase:'ordnance',terrain:[],waves:[],salvos:[],ships:[],units:[],fleets:[{list:'gothic'},{list:'gothic'}],cmd:[null,null]})
 const rolls=[1,4,1,4,3,1,5];await a.ringSetup(()=>rolls.shift());const [d,e]=['Defender','Enforcer'].map(k=>g.ships.find(s=>s.cls===k));assert.equal(d.pts,125);assert.equal(e.weapons[0].bays,2);assert(e.weapons[1].bomb);assert(!d.fixed&&!e.fixed);e.x=d.x+1;e.z=d.z
 const shot=async t=>(await a.defend(t,{team:atk,str:6,x:1,z:1},'torps','test')).tv
 assert.equal(await shot(e),3);assert.equal(await shot(d),4);g.flakPhase=1;assert.equal(await shot(d),6);console.log('fleet defence',atk,'ok')
}
for(const atk of [0,1]){
 a.newGame();const g=a.G;Object.assign(g,{scen:'fan50116',atk,auto:true,turn:1,phase:'enemy',terrain:[],ships:[],units:[],fleets:[{list:'gothic'},{list:'gothic'}],cmd:[null,null]})
 const rolls=[5,4,1,4,2,4,3];await a.ringSetup(()=>rolls.shift());const q=g.ships.find(s=>s.cls==='Commander');assert(q.unit.placed&&!q.off&&q.team===1-atk);assert.deepEqual([q.hp,q.shields,q.speed,q.turrets],[6,1,25,1]);assert.deepEqual(q.weapons.map(w=>[w.arc,w.range,w.fp]),[['left',30,4],['right',30,4]]);console.log('Commander',atk,'ok')
}
