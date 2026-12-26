/* Exercise the actual prompts and answer callbacks. Do not patch a game function.
   Bench instant waits for animations, but Titan's optional contract must be played by hand. */
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','FIRST_PLACEMENT','PLACEMENT_STEP','missionPlan'],{simulation:true})
for(const top of [false,true])for(const enable of [false,true]){
 a.newGame()
 const g=Object.assign(a.G,{scen:'fan10093',atk:0,phase:'deploy',auto:false,units:[],terrain:[],
  ships:[{team:0,cmd:true,name:'Flagship',pts:10},{team:1,cmd:true,name:'Rival',pts:9}]})
 function answer(yes,no,pick){assert.equal(g.prompt.yes,yes);assert.equal(g.prompt.no,no);g.prompt.res(pick)}
 const place=()=>a.FIRST_PLACEMENT[a.missionPlan().firstPlacement](6,1)
 delete globalThis.bfgBench
 const titan=place();answer('TOP','BOTTOM',top);await Promise.resolve();answer('ENABLE','STANDARD',enable)
 assert.equal(await titan,0);assert.equal(g.top965,top?0:1)
 assert(g.ships.every(s=>!!s.flag965===enable&&s.name.startsWith('★ ')===enable))
 globalThis.bfgBench={}
 g.scen='fan10053'
 const sector=place();answer('TOP','BOTTOM',top)
 assert.equal(await sector,0);assert.equal(g.top829,top?0:1);assert.equal(Math.abs(g.yaw829),Math.PI/2)
 g.scen='fan60101'
 const choose=()=>a.PLACEMENT_STEP[a.missionPlan().placementStep](),before=Math.random
 let i=0
 try{
  Math.random=()=>i++===0?.95:.01
  const corner=choose();await Promise.resolve();answer('LEFT','RIGHT',enable);await corner
  assert.equal(g.alurmenLeft,enable?0:1);await choose();assert.equal(i,2)
 }finally{Math.random=before}
}
console.log('Titan flags and strip, sectors bearing, Alurmen corner retained: both prompt answers passed')
