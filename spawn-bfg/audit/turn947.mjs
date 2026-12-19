// Exercise the real turn start instead of evaluating a fragment of its first line.
import {loadGame} from './loadgame.mjs'
import {outcome680} from '../fan678.js'
import assert from 'node:assert/strict'
const a=await loadGame(['G','newGame','turnStart','alive','musterUnit'])
globalThis.bfgBench={}
let count=0
for(const team of [0,1])for(const hp of [8,5,4,1,0]){
 a.newGame()
 const g=Object.assign(a.G,{scen:'fan80002',atk:1-team,turn:10,auto:true,phase:'move'})
 const u={ships:[['callisto','Test']],name:'Monitor'}
 const s=a.musterUnit({list:'gothic',team,units:[u]},team,u).ships[0]
 Object.assign(s,{x:0,z:0,off:false,thing:{at:{x:0,z:0}},hp,dead:!hp})
 await a.turnStart();assert.equal(g.mouse904,undefined)
 g.turn++;await a.turnStart();assert.equal(g.mouse904,hp>4)
 const result=()=>outcome680({n:59},g.ships,g.atk,g.turn,0,a.alive)
 assert.equal(result(),hp>4?team:hp?null:g.atk)
 if(hp>4){s.dead=true;g.turn++;await a.turnStart();assert.equal(result(),team)}
 count++
}
console.log(count,'turn 11 boundary cases')
