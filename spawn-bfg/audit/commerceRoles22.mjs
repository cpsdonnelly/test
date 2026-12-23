import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','LISTS','allowed236','musterUnit','placeUnit','layout'])
let count=0
for(const atk of [0,1])for(const [list,{fac}] of Object.entries(a.LISTS)){
 a.newGame();const team=1-atk,g=Object.assign(a.G,{scen:'fan40202',atk,auto:true,phase:'deploy',terrain:[],dep:{}})
 assert(a.allowed236(atk,list),list);assert.equal(a.allowed236(team,list),fac!=='tyranids',list)
 if(fac==='tyranids')continue
 const u=a.musterUnit({list},team,{name:'Convoy',ships:[['transport','Cargo']]});const s=u.ships[0];s.freight683=true
 const L=a.layout(u,[-8,0]);assert(L.ok);a.placeUnit(u,L)
 const want={tau:'courier487',necrons:'dirge',eldar:'sunCargo253',darkeldar:'thornCargo253'}[fac]||'transport'
 assert.equal(s.skin79||s.cls,want,list);assert.equal(s.transport,1,list);count++
}
console.log('both roles and sides, transports placed:',count)
