// The Ly'tan battles, the swarm that regrows, the tanker and the Remoras, against Project Distant Darkness and Magazine 6.
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {baitWinner,broodSpots,lytan,regrowth,ringOf,standOver,standWinner} from '../lytan.js'
import {fuelTanker,starLiner} from '../freight500.js'
const ship=(team,o={})=>({team,dead:false,off:false,unit:{},...o})
{ // results
 const flag=ship(0,{mustLive:true,lytan:true}),sheva=ship(0,{mustLive:true,off:true,unit:{reserve:true}}),other=ship(0),all=[flag,sheva,other,ship(1)]
 assert.equal(baitWinner(all,0),0,'a ship still waiting is not lost')
 flag.dead=true;assert.equal(baitWinner(all,0),null);sheva.dead=other.dead=true;assert.equal(baitWinner(all,0),1)
 const hero=ship(0,{mustLive:true}),lead=ship(0,{lytan:true}),field=[hero,lead,ship(1)]
 assert.equal(standWinner(field,0),0);assert(!standOver(field));hero.dead=true;assert.equal(standWinner(field,0),null);lead.dead=true;assert.equal(standWinner(field,0),1);assert(standOver(field))
}
{ // geometry: 20 to 40 cm, and every edge spot on the table facing in
 for(const p of ringOf(7,Math.random)){const r=Math.hypot(p.x,p.z);assert(r>=2&&r<=4)}
 for(let e=0;e<4;e++)for(const {yaw,spots} of broodSpots(e,3,9,6))for(const p of spots){assert(Math.abs(p.x)<9&&Math.abs(p.z)<6);assert(-Math.sin(yaw)*p.x-Math.cos(yaw)*p.z<0,'faces the table')}
}
{ // escorts wait for three, capitals do not, nothing returns twice
 const e=()=>ship(1,{escort:true,dead:true}),dead=[e(),e(),ship(1,{dead:true}),ship(0,{dead:true})]
 assert.deepEqual(regrowth(dead,1).map(g=>g.length),[1]);dead.push(e());assert.deepEqual(regrowth(dead,1).map(g=>g.length),[1,3]);for(const s of dead)s.regrown=true;assert.equal(regrowth(dead,1).length,0)
}
for(const h of [fuelTanker,starLiner])assert.deepEqual([h.hp,h.speed,h.turn,h.shields,h.armor,h.turrets,h.weapons[0].fp,h.weapons[0].range,h.thrustDice],[2,15,45,1,5,1,2,15,3])
globalThis.bfgBench={}
const a=await loadGame('newGame G muster fleetOf expedition1383 baitLytan standByLytan heroesArrive leadHasMoved regrow last1388 place1388 critRoll catastrophe257 turNeed PRESETS musterUnit'.split(' '))
const start=(scen,atk,builds)=>{a.newGame();const g=a.G;Object.assign(g,{scen,atk,mode:0,turn:1,phase:'enemy',auto:true,ships:[],units:[],cmd:[null,null],terrain:[],waves:[],blasts:[]});a.muster([0,1].map(t=>a.fleetOf(builds(t))));return g}
{ // the tanker adds 2 to both rolls, capped at 12
 const g=start('fan20006',0,t=>a.expedition1383(t,0,false));const s=a.musterUnit(g.fleets[0],0,{name:'t',ships:[['fuelTanker','t']]}).ships[0],q=a.musterUnit(g.fleets[0],0,{name:'l',ships:[['starLiner','l']]}).ships[0]
 assert.equal(s.volatile,2);assert.equal(a.catastrophe257('fuelTanker',()=>3,2).v,8);assert.equal(a.catastrophe257('fuelTanker',()=>6,2).v,12);assert.equal(a.catastrophe257('starLiner',()=>3,q.volatile).v,6)
 const five=a.critRoll({...q,crit:{...q.crit}},7),seven=a.critRoll({...s,crit:{...s.crit}},5);assert.equal(five.name,seven.name)
}
for(const atk of [0,1]){
 let g=start('fan20006',atk,t=>a.expedition1383(t,atk,false))
 const lead=g.ships.find(s=>s.cls==='explorer4');assert.equal(g.ships.filter(s=>s.team===atk).length,8);assert.equal(lead.maxHp,12)
 g=start('fan90201',atk,t=>a.expedition1383(t,atk,true));const heroes=g.ships.filter(s=>s.team===atk&&s.cls==='protector');assert.equal(heroes.length,5)
 for(const s of heroes)Object.assign(s,{waitsForLead:true,moved:true});a.leadHasMoved({});assert(heroes.every(s=>!s.moved&&!s.waitsForLead))
 g=start('fan90501',atk,t=>a.last1388(t,atk,true));a.place1388(true);const bugs=g.ships.filter(s=>s.team!==atk),hive=bugs[1],n=g.ships.length
 hive.dead=true;const drones=bugs.filter(s=>s.escort).slice(0,2);for(const s of drones)s.dead=true
 await a.regrow();assert.equal(g.ships.length,n,'nothing on turn one');g.turn=2;await a.regrow();assert.equal(g.ships.length,n+1)
 const back=g.ships.at(-1);assert.equal(back.cls,hive.cls);assert.equal(back.hp,back.maxHp);assert.equal(back.ld,hive.ld);assert.equal(back.weapons.length,hive.weapons.length);assert(!back.off)
 await a.regrow();assert.equal(g.ships.length,n+1)
 bugs.filter(s=>s.escort&&!s.dead)[0].dead=true;await a.regrow();assert.equal(g.ships.length,n+4);assert.equal(g.ships.at(-1).unit.ships.length,3)
}
{const yard={remora:true};assert.deepEqual(a.PRESETS(4,yard),[['O','O','O','O']]);for(const faction of ['imperial','orks','eldar'])assert.equal(a.turNeed({faction},{from:yard}),5)}
console.log('Ly’tan battles, regrowth, tanker and Remoras passed')
