import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
const a=await loadGame(['roundRanks','activationRank'],{simulation:true})
for(const [speed,spd,hp,expected] of [[15,null,8,11],[25,null,8,12],[30,null,3,12],[35,[15,20,35],8,13]]){
 const s={speed,spd,hp,maxHp:8,ld:8,bridge:0},u={team:0,ships:[s]};s.unit=u
 a.setup({units:[u],cmd:[{},{}]})
 assert.equal(a.activationRank(u,[s]).i,expected)
 assert.equal(a.roundRanks().ranks.get(u).i,expected)
 s.off=true;assert.equal(a.roundRanks().ranks.size,0)
}
import {stockBag,replacement,orders} from '../activationOrders.js'
for(const mode of [0,1,2,3]){
 const c={rerolls:2},g={mode,cmd:[c],ships:[{elite333:c}]};stockBag(g);stockBag(g);assert.equal(c.rerolls,[2,4,2,4][mode])
}
for(let i=0;i<5;i++)for(let j=0;j<4;j++)assert.notEqual(i,replacement([0,1,2,3,4],i,()=>j/4))
const units=[{team:0,ships:[]},{team:1,ships:[]}],cmd=[{rerolls:1},{rerolls:1}],rolls=[1,2,5,6]
const ctl=orders({ships:[]},{say(){},live:()=>true,local:()=>null,phase:'shoot',fleet:t=>cmd[t].rerolls?cmd[t]:null,roll:()=>rolls.shift(),ai:()=>true,spend:c=>c.rerolls--})
assert.equal(await ctl.redraw(units,0),units[1]);assert.deepEqual(cmd.map(c=>c.rerolls),[0,0]);cmd[1].rerolls=1;await ctl.force(units);assert.equal(units[0].team,1)
import {phaseBag} from '../activationOrders.js'
for(const bonus of [0,2]){
 const units=[{team:0},{team:1}],meter=phaseBag(),dice=[...units,...Array(bonus).fill(units[0])]
 assert.deepEqual(meter.draw(dice,1).left,[1+bonus,0])
 const redrawn=meter.draw(dice,0)
 assert.deepEqual(redrawn.left,[bonus,1]);assert.deepEqual(redrawn.used,[0,0])
 if(bonus){dice.pop();assert.deepEqual(meter.draw(dice,0).used,[0,0])}
 meter.finish(0);assert.deepEqual(meter.draw([units[1]],1).used,[1,0]);meter.finish(1)
 assert.deepEqual(redrawn.used,[1,1]);assert.deepEqual(phaseBag().draw(units,0).used,[0,0])
}
console.log('Solo phase counts: draws, replacement, pass, two completions and reset passed')
