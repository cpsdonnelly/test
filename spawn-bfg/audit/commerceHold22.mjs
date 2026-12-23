import assert from 'node:assert/strict'
import {commerceWave,commerceSetup} from '../reserveEntry.js'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={}
const a=await loadGame(['newGame','G','musterUnit','vp','placeUnit','layout','alive','finish'])
for(const atk of [0,1]){
 a.newGame();const g=Object.assign(a.G,{scen:'fan40202',atk,auto:true,turn:1,phase:'enemy',terrain:[],fleets:[{list:'gothic'},{list:'incursion'}]})
 for(let i=0;i<3;i++)a.musterUnit(g.fleets[atk],atk,{name:'Hunter',ships:[['lunar','Hunter']]})
 const f=a.musterUnit(g.fleets[1-atk],1-atk,{name:'Cargo',ships:[['transport','Cargo']]}).ships[0];f.freight683=true;f.off=false;f.x=-8;f.z=0
 let askCount=0
 const api={isAI:()=>false,ask:async()=>{askCount++;return false},alive:a.alive,place:async(u,edges)=>{g.tradeEdge=edges;const l=a.layout(u,[8.7,0]);assert(l.ok);a.placeUnit(u,l);g.tradeEdge=null}}
 await commerceSetup(g,atk,api);await commerceWave(g,atk,api);assert.equal(askCount,2);assert.equal(g.units.filter(u=>u.reserve).length,2)
 for(let t=2;t<=7;t++){g.turn=t;await commerceWave(g,atk,api);await commerceWave(g,atk,api);assert.equal(askCount,2*t)}
 const hunter=g.ships[2];hunter.dead=true;g.turn++;await commerceWave(g,atk,api);assert.equal(askCount,16);assert.equal(g.units.filter(u=>u.reserve).length,2)
 const mark={};g.phase='enemy';Object.defineProperty(g.ships[1],'disengaged',{get:()=>false,set(v){assert(v);throw mark}})
 try{await a.finish()}catch(e){if(e!==mark)throw e}
 assert(g.ships[0].disengaged)
}
console.log('Both seats: one compulsory turn-one entry, two wait through turn seven, never forced later, counted as disengaged at settlement')
