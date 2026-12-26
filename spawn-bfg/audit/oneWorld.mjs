// XR core s.39: at most one planet on the table, so a mission's own world bars the random roll and the menu. XR p.54: low orbit lances need a 4+ in any battle.
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={}
const g=await loadGame('G newGame randomTerrain worldTaken lowGate terr'.split(' '),{simulation:true})
const worlds=()=>g.terr().filter(t=>t.kind==='planet').length
async function roll(scen,flag){
 let most=0,any=0
 for(let i=0;i<60;i++){
  g.newGame();Object.assign(g.G,{scen,auto:true,terrain:[],ter:{zone:3},effects:null,sun:null,fleets:[{list:'gothic'},{list:'incursion'}],...flag})
  await g.randomTerrain();most=Math.max(most,worlds());any+=worlds()
 }
 return [most,any]
}
const [most,any]=await roll('fleet',{});assert.equal(most,1);assert(any>5,'an ordinary battle still rolls planets')
for(const [scen,flag] of [['assault',{}],['purge',{}],['iyanden',{}],['strike',{}],['fan60201',{}],['fan10073',{}],['fan10101',{}]])assert.deepEqual(await roll(scen,flag),[0,0],scen)
g.newGame();g.G.scen='fleet';g.G.terrain=[{kind:'planet',x:0,z:0,r:1,well:1}];assert(g.worldTaken())
const shot=(low,ground,lance=true)=>({m:{name:'x',low,ground,x:0,z:0,unit:{}},w:{lance,fp:4}}),real=Math.random
const kept=(v,q)=>{Math.random=()=>v;try{return g.lowGate([q]).length}finally{Math.random=real}}
assert.deepEqual([kept(.3,shot(true)),kept(.6,shot(true)),kept(.1,shot(false)),kept(.1,shot(true,true)),kept(.1,shot(true,false,false))],[0,1,1,1,1])
console.log('one world per table; low orbit lances on a 4+')
process.exit(0)
