/* XR 15 launch limit with a station in the fleet, and the Nicassar Rig on the station critical table. */
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','musterUnit','critRoll','flightLimit','roomFor','launchCraft'])
a.newGame();const g=a.G
Object.assign(g,{scen:'clash',atk:0,auto:true,turn:1,phase:'enemy',terrain:[],ships:[],units:[],waves:[],fleets:[{list:'gothic'},{list:'incursion'}],cmd:[null,null]})
const put=(k,x)=>{const u=a.musterUnit({list:'gothic'},0,{ships:[[k,k]]});g.units.push(u);if(!g.ships.includes(u.ships[0]))g.ships.push(u.ships[0]);return Object.assign(u.ships[0],{x,z:0,yaw:0,off:false})}
const st=put('dormant490',0),cv=put('dictator',4),goal={x:9,z:9}
const all=a.flightLimit(0),bays=s=>s.weapons.find(w=>w.bays)
assert.equal(all,8+bays(cv).bays)
st.crit.bay48=1;assert.equal(a.flightLimit(0),bays(cv).bays);assert.equal(a.launchCraft(st,['F'],goal),null);st.crit.bay48=0
a.launchCraft(st,Array(8).fill('F'),goal);assert.equal(a.roomFor(cv),bays(cv).bays)
bays(st).loaded=true;const again=a.launchCraft(st,Array(8).fill('F'),goal);assert.equal(again.sq.length,bays(cv).bays);assert.equal(a.roomFor(st),0)
st.crit.bay48=1;assert(a.roomFor(cv)<0);bays(cv).loaded=true;assert.equal(a.launchCraft(cv,['F'],goal),null)
const out=[];for(let v=2;v<=12;v++){const r=put('rig495',-4),c=a.critRoll(r,v);out.push(v+' '+c.name);if(v<=6)assert.deepEqual([c.name,c.extra,r.shields,r.turrets],['REACTORS DAMAGED',1,1,3]);assert(!r.crit.engine&&!r.crit.thruster)}
console.log('launch limit pass · rig',out.join(' · '))
