import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','ringSetup','LISTS'])
let n=0
for(const list of ['hivefleet','vanguard4','gestating','gothic'])for(const atk of [0,1])for(const die of [4,5,6]){
 a.newGame();Object.assign(a.G,{scen:'fan50116',atk,auto:true,turn:1,phase:'enemy',terrain:[],ships:[],units:[],fleets:[0,1].map(t=>({list:t===atk?'gothic':list})),cmd:[null,null]})
 const rolls=[die,1,1,1,1,1,1];await a.ringSetup(()=>rolls.shift()||1)
 const s=a.G.ringHub
 assert.deepEqual([s.title,s.hp,s.pts],die===4?['Orbital Dock',6,90]:list==='gothic'?['Space Station',8,150]:['Infested Space Station',10,150]);n++
}
console.log(n,'passed')
