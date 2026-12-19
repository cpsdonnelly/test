import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import {fit1380,city1383,expedition1383} from '../darkness1380.js'
globalThis.bfgBench={};const a=await loadGame('newGame G muster musterUnit tracked bayN PRESETS thrustDice'.split(' '))
for(const atk of [0,1])for(const last of [false,true]){
 a.newGame();const g=a.G;Object.assign(g,{scen:last?'fan90201':'fan20006',atk,mode:0,turn:1,auto:true,ships:[],units:[],cmd:[null,null]})
 const fs=[0,1].map(team=>expedition1383(team,atk,last));for(const f of fs)for(const u of f.units){u.name=u.ships[0];u.ships=u.ships.map(c=>[c,c])}a.muster(fs)
 const e=g.ships.find(q=>q.cls==='explorer4');assert.equal(e.hp,last?7:12);assert.equal(e.skin79,'lytanExplorer');assert.equal(e.weapons.length,3);
 const checkDecks=(ship,n)=>{
  assert.equal(ship.weapons.filter(w=>w.bays).length,1)
  for(const [port,starboard] of [[0,0],[1,0],[0,1],[1,1],[0,0]]){
   Object.assign(ship.crit,{port,starboard});assert.equal(a.bayN(ship),(2-port-starboard)*n,ship.title+' '+port+'/'+starboard)
  }
 }
 e.off=false;assert.equal(a.bayN(e),last?3:6);checkDecks(e,3)
 const carrier=a.musterUnit({list:'kororvesh'},atk,{name:'Carrier',ships:[['custodian','Carrier']]}).ships[0]
 carrier.off=false;fit1380(carrier,56,true);assert.equal(carrier.skin79,'revivalCarrier');checkDecks(carrier,2)
 assert.equal(g.ships.filter(q=>q.cls==='warden5'&&q.weapons[0].lance===2).length,2)
 const p=g.ships.find(q=>q.cls==='protector'&&q.team===atk);assert(a.PRESETS(1,p).flat().includes(last?'T':'B'));assert.equal(a.thrustDice(p,[p]).length,5)
 if(last){assert.equal(g.ships.filter(q=>q.cls==='hero4'&&q.braced).length,2);assert(!g.ships.some(q=>q.team!==atk&&q.pdd1380))}else assert.equal(g.cmd[1-atk].rerolls,2)
}
const c={cls:'city496'};city1383(c);assert.equal(c.hp,12);assert.equal(c.weapons[1].torp,6);assert(a.PRESETS(2,c).flat().includes('B'));console.log('four musters and city passed')

for(const atk of [0,1]){
 a.newGame();Object.assign(a.G,{scen:'fan40016',atk,turn:1,auto:true,ships:[],units:[],cmd:[null,null]})
 const city=()=>a.musterUnit({list:'kororvesh'},atk,{name:'City',ships:[['city496','City']]}).ships[0]
 const s=city();city1383(s);s.off=false
 assert.equal(s.skin79,'orbitalPort');assert.equal(s.unit.pts,130);assert.equal(s.maxHp,12);assert(a.tracked(s));assert.equal(s.track,0)
 assert.equal(a.bayN(s),2);for(const w of s.weapons){assert(!w.arc);assert.deepEqual(w.arcs,['left','front','right','rear'])}
 const normal=city();assert.equal(normal.hp,10);assert.equal(normal.weapons.find(w=>w.bays).bays,4)
 const twin=city();city1383(twin);s.weapons[2].decks45.bay48=0;assert.equal(twin.weapons[2].decks45.bay48,2)
}
