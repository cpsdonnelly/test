import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
const g=await loadGame(['rockPassage','points751','wreckTokens','salvageLedger'],{simulation:true})
const t={x:0,z:0,a:1,b:.5,r:.9},f=(x,z,planet=false)=>g.rockPassage(t,x,z,3,0,planet)
assert.equal(f(-2,0),1);assert.equal(f(-2,0,true),1/3);assert.equal(f(0,0),1/3);assert.equal(f(-1,.5),null);assert.equal(f(1,0),null);assert.equal(f(-2.5,0),null)
g.setup({scen:'fan10103',ships:[{team:0,jump751:true}]});assert.equal(g.points751(0,0).win,null)
console.log('geometry and BP passed')
const a=g
a.setup({scen:'fan90041',ships:[],wreck844:[0,1,0,0,null,0,null].map((claim840,i)=>({claim840,gone:i===0}))})
assert.deepEqual(a.wreckTokens(0),[1,3,4,6]);assert.equal(a.points751(0,0).x,12);assert.equal(a.points751(0,0).y,10);assert.match(a.salvageLedger(),/800 VP · \+3 BP/)
console.log('numbered tokens retained after destruction; BP cap passed')
const h=await loadGame(['rockPath'],{simulation:true})
for(const [x,z,a] of [[8,0,0],[-8,0,Math.PI],[0,5,Math.PI/2],[0,-5,-Math.PI/2]]){
 const path=h.rockPath({x,z,a},[]);assert(path.leaves);assert.equal(path.stop,1/3)
}
const crossing=h.rockPath({x:-9,z:0,a:0},[{kind:'planet',x:-7,z:0,r:.9}]);assert(crossing.hit);assert.equal(crossing.stop,1/3)
assert.equal(h.rockPath({x:-9,z:0,a:0},[{kind:'cloud',x:-7,z:0,r:.9}]).stop,1)
console.log('all four edges, gas and planet passed')
const u=await loadGame(['ownWreck67','takeWreck'],{simulation:true});u.setup({scen:'fan90041'})
const wreck={team:0,dead:true,hulk:'drifting',salvage844:true,name:'Wreck 1'}
for(const team of [0,1])assert(u.ownWreck67({team},wreck))
assert(!u.takeWreck(wreck,{team:0},1));assert(u.takeWreck(wreck,{team:1},2));assert(!u.takeWreck(wreck,{team:0},6));wreck.gone=true;assert(!u.ownWreck67({team:0},wreck))
console.log('both fleets can target wreck; failed attempt, claim, duplicate, destruction passed')
