import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {load683} from '../fan678.js'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','musterUnit','SC','vp','POINTS'])
for(const atk of [0,1]){
 a.newGame();const d=1-atk,g=Object.assign(a.G,{scen:'fan40202',atk,auto:true,phase:'deploy',terrain:[],fleets:[{list:'gothic'},{list:'incursion'}]})
 const ass=a.musterUnit(g.fleets[atk],atk,{name:'Hunter',ships:[['lunar','Hunter']]}).ships[0];ass.off=false
 const cargo=['bulk500','clip500','armed500','transport'].map(cls=>({cls,fee:cls==='transport'?0:a.POINTS[cls]}))
 load683(a.SC().fan,d,g.fleets[d],a.musterUnit,cargo)
 const [bulk,clip,armed,standard]=g.ships.filter(s=>s.freight683)
 bulk.dead=true;clip.escaped=true;armed.off=standard.off=false
 assert.equal(a.vp(atk),140);assert.equal(a.vp(d),120)
 ass.off=ass.disengaged=true;assert.equal(a.vp(atk),140);const victory=a.vp(d);armed.off=standard.off=true;assert.equal(victory-a.vp(d),210)
 console.log(atk,'heavy destroyed, clipper escaped, two survivors passed')
}
