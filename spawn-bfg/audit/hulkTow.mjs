// Space Hulk Convoy, Planet Killer 1 p.48: zones, waking weapons, the 15-damage limit.
import fs from 'fs'
import assert from 'assert/strict'
import {sheets678} from '../fan678.js'
import {ambushBands,convoyBox,fieldFits,storedArms,towDirection,towWinner,wakes} from '../hulkTow.js'
const cm=z=>[(z.x1-z.x0)*10,(z.z1-z.z0)*10].map(Math.round)
assert.deepEqual(ambushBands.map(cm),[[180,45],[180,45]])
assert.deepEqual([1,3,4,6].map(towDirection),[1,1,-1,-1])
assert(convoyBox(1).x0===-9&&convoyBox(-1).x1===9)
assert.deepEqual([[0,3.5],[0,2],[0,-5.5],[7,3],[8,4.6]].map(([x,z])=>fieldFits(x,z,1,[])),[true,false,false,false,true])
assert(!fieldFits(0,3.5,1,[[1,3.5,.5]]))
const g=(arc,o)=>({arc,...o}),h={weapons:[...['front','left','right'].map(a=>g(a,{fpD:[2,6,6]})),g('front',{fp:8,fpNear:12}),{lance:4},
 ...['front','left','right'].map(a=>g(a,{torp:12})),{bays:16}]}
const store=storedArms(h.weapons);assert.equal(store.length,9);assert(store.every(v=>v.weapon)&&!store.some(v=>v.weapon.bays))
assert.equal(wakes(store,9).weapon.arc,'rear');assert.equal(wakes(store,5).weapon.arc,'right');assert(wakes(store,10).orks)
store[4].awake=true;assert.equal(wakes(store,5),null)
/* Goals are keyed by sheet number: a wrong one leaves the mission on plain victory points. */
for(const [code,rule] of [['40121','tow'],['40116','norduun']])assert.equal(sheets678.find(r=>r.code===code).goal?.result,rule,code)
const numbers=[...fs.readFileSync(new URL('../sheetGoals.js',import.meta.url),'utf8').split('export const goals')[1].split('\n}')[0].matchAll(/(?:^|[ ,])(\d+):\{/gm)].map(m=>m[1])
assert(numbers.length>60);assert.equal(new Set(numbers).size,numbers.length,'a sheet has two goals')
const s=o=>[{towedHulk:true,hp:20,...o}],yes=()=>true
assert.deepEqual([s({}),s({hp:5}),s({hp:4}),s({off:true,escaped:true}),s({off:true})].map(v=>towWinner(v,yes)),[null,null,'a','d','a'])
assert.equal(towWinner(s({}),t=>t==='d'),'d')
console.log('hulk tow holds')
