import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}; const a=await loadGame('G newGame musterUnit launchCraft distCm edge1165 graph1056 pack385 unpack385'.split(' '));let cases=0
for(const team of [0,1])for(const span of [1,1.5,2,2.5,3])for(const z of [-4,-.2,0,.2,4])for(const k of ['A','B','T']){
 a.newGame();const g=Object.assign(a.G,{turn:1,phase:'shoot',scen:'assault',atk:1-team,auto:true,fleets:[0,1].map(i=>({team:i,list:i===team?'harvest':'gothic'}))});const t=a.musterUnit(g.fleets[team],team,{name:'Buried',ships:[['tomb1160','Buried']]}).ships[0];Object.assign(t,{x:0,z:0,low:true,off:false,span1160:span});const goal={x:-3,z},w=a.launchCraft(t,[k],goal);assert(w);assert.equal(w.z,Math.sign(z)*Math.min(Math.abs(z),span/2));assert.equal(w.z,a.edge1165(t,goal));const q=a.unpack385(JSON.parse(JSON.stringify(a.pack385(g))),[]);assert(!a.graph1056(q),a.graph1056(q));assert.equal(q.waves[0].from,q.ships[0]);cases++
}console.log('Tomb nearest edge and launch restore',cases)
const b=await loadGame(['G','newGame','tombArc1225','musterUnit']);let checks=0
for(const team of [0,1])for(const choice of [null,0,1]){
 b.newGame();const g=Object.assign(b.G,{scen:'assault',turn:1,phase:'shoot',atk:1-team,auto:true});const t=b.musterUnit({team,list:'harvest'},team,{name:'Tomb',ships:[['tomb1160','Citadel']]}).ships[0];Object.assign(t,{x:0,z:0,span1160:2,low:true,off:false});const action=b.tombArc1225(t,{team:1-team,x:20,z:0,low:true,str:1},true);g.menu385.res(choice);await Promise.resolve();if(choice===1)g.dockTap([0,-3]);await action;assert(!g.dockTap&&!g.menu385&&t.arc1225===undefined&&!t.weapons[0].fired);checks++
}console.log(checks,'marker cancel, nearest and manual out-of-range cleanup')
const z=await loadGame('newGame G musterUnit edge1165 distCm suppression1160'.split(' '));let checked=0
for(const span of [1,1.5,2,2.5,3])for(const origin of [-1,0,1])for(const team of [0,1]){
 z.newGame();const g=Object.assign(z.G,{scen:'assault',turn:1,phase:'shoot',atk:1-team,auto:true});const t=z.musterUnit({team,list:'harvest'},team,{name:'Citadel',ships:[['tomb1160','Buried']]}).ships[0];Object.assign(t,{x:0,z:0,low:true,off:false,span1160:span,arc1225:origin*span/2});g.blasts=[{x:0,z:-span/2},{x:0,z:span/2}];const target={x:3,z:span/2};assert.equal(z.edge1165(t,target),origin*span/2);assert.equal(z.distCm(t,target),30);assert.equal(z.suppression1160(t),2);delete t.arc1225;assert.equal(z.edge1165(t,target),target.z);checked++
}console.log(checked,'manual origins independent of suppression and range')
