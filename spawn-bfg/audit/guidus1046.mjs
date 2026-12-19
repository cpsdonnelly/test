import {loadGame} from './loadgame.mjs'
import {convoy1046,load683,fan678,cargo683} from '../fan678.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('newGame G fleet1046 assign1046 deploy1046 musterUnit event976 ldNow vp pack385 unpack385 graph1056'.split(' '))
for(const atk of [0,1])for(let v=1;v<=10;v++){
 a.newGame();const r=fan678.fan30511.fan,g=a.G;Object.assign(g,{scen:'fan30511',atk,mode:0,turn:3,actor:1-atk,auto:true,ships:[],units:[],fleets:[],terrain:[],cmd:[null,null],blasts:[],manifest690:convoy1046()})
 for(const team of [atk,1-atk]){const f=a.fleet1046(team);for(const u of f.units)a.musterUnit(f,team,{...u,name:u.ships[0],ships:u.ships.map(c=>[c,c])})}
 a.assign1046();for(const t of [atk,1-atk])assert.equal(g.units.reduce((n,u)=>n+(u.team===t?u.pts:0),0),t===atk?1485:875)
 load683(r,1-atk,{list:'gothic'},a.musterUnit,g.manifest690);const cargo=g.ships.filter(s=>s.freight683);assert.equal(cargo.length,17);assert.deepEqual([...new Set(cargo.map(s=>s.unit))].map(u=>u.ships.length),[3,3,5,2,4]);assert.deepEqual(cargo.slice(-4).map(q=>q.ld),[7,6,5,6]);assert.equal(cargo.at(-1).unit.name,'St. Helena Squadron');assert.equal(cargo.filter(s=>s.cls==='decoy502').length,2)
 a.deploy1046();const box=r.map.find(v=>v.startsWith('b ')).split(' ').slice(1,5).map(Number);for(const m of cargo){const x=90+10*m.x,z=60+10*m.z,b=m.base*10;assert(x-b>=box[0]&&x+b<=box[0]+box[2]&&z-b>=box[1]&&z+b<=box[1]+box[3],m.name)}for(const u of g.units)for(let i=1;i<u.ships.length;i++)assert(Math.hypot(u.ships[i].x-u.ships[i-1].x,u.ships[i].z-u.ships[i-1].z)<=1.5,u.name);for(const q of g.ships){assert(Math.abs(q.x)+q.base<=9&&Math.abs(q.z)+q.base<=6,q.name);for(const t of g.ships)if(q!==t)assert(Math.hypot(q.x-t.x,q.z-t.z)>=q.base+t.base,q.name+' / '+t.name)}
 for(const s of g.ships)Object.assign(s,{x:s.team===atk?4:-4,z:0,off:false});assert.equal(a.ldNow(cargo[0]),7)
 await a.event976(1-atk,v,()=>1);if(v===2)assert(cargo.some(q=>q.cls==='clip500'&&q.order==='aaf'));if(v===3||v===4)assert(cargo.some(q=>q.cls===(v===3?'clip500':'armed500')&&q.help976===3))
 if(v===6||v===7){assert.equal(cargo.filter(q=>q.help976===3).length,v-4);assert.equal(cargo.filter(q=>q.help976===3&&q.cls==='decoy502').length,1)}
 const next=a.unpack385(JSON.parse(JSON.stringify(a.pack385(g))),[]),convoy=next.ships.filter(s=>s.freight683)
 assert.equal(a.graph1056(next),'');assert.deepEqual(convoy.map(s=>[s.name,s.ld,s.pts]),cargo.map(s=>[s.name,s.ld,s.pts]))
 convoy[0].pts++;assert.match(a.graph1056(next),/P-481/);convoy[0].pts--;convoy[0].unit.ships.reverse();assert.match(a.graph1056(next),/P-481/)
 const before=a.vp(1-atk);for(const [i,s] of cargo.entries()){
 const state=[s.off,s.disengaged,s.escaped];s.off=s.disengaged=s.escaped=true
 const expected=[10,0,10,10,0,10,10,10,10,10,10,30,30,20,20,30,20][i]
 assert.equal(a.vp(1-atk)-before,expected,s.name);assert.equal(cargo683(r,g.ships,atk).delivery1046,expected);[s.off,s.disengaged,s.escaped]=state
 }for(const s of cargo){s.off=s.disengaged=s.escaped=true}assert.equal(a.vp(1-atk)-before,240);assert(cargo683(r,g.ships,atk).done)
}
console.log('20 Guidus roster, event and scoring cases')
const b=await loadGame('newGame G musterUnit tender1081 thrustDice'.split(' '));b.newGame();const world=Object.assign(b.G,{scen:'fan30511',turn:1,atk:1,auto:true,phase:'move',ships:[],units:[]});load683(fan678.fan30511.fan,0,{list:'gothic'},b.musterUnit,convoy1046());const q=world.ships.find(s=>s.tender1081),c=world.ships.find(s=>s.clip1081);assert.equal(c.speed,30);assert.equal(c.turn,90);assert.equal(b.thrustDice(c,[c]).length,5);assert.equal(b.thrustDice(q,[q]).length,3);assert.equal(q.maxHp,6);Object.assign(q,{x:0,z:0,off:false,hp:4});b.tender1081(0);world.turn++;b.tender1081(0);assert.equal(q.hp,5);b.tender1081(0);assert.equal(q.hp,5)
assert.equal(q.cls,'forgeTender');assert.equal(q.transport,1);assert.equal(q.ld,5);assert.deepEqual(q.weapons.map(w=>[w.range,w.fp]),[[15,3],[15,3],[15,3]])
Object.assign(q,{hp:3});world.turn++;b.tender1081(0);assert.equal(q.hp,3)
