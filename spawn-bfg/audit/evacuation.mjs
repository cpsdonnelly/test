// Evacuation of Sy'Lkell, BFG Magazine 19 p.12-13: waking, withdrawal, awards, the admiral and the printed force.
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {merchantsFor,wakeNeed,loading,pinned,evacuationScore} from '../evacuation.js'
assert.deepEqual([1,2,3,4,8].map(wakeNeed),[null,6,5,4,1])
assert.deepEqual([499,500,1500].map(merchantsFor),[0,1,3])
const m=(o={})=>({evacuee:true,...o}),row=[m({standby136:true}),m({disengaged:true}),m({disengaged:true,hurt:true}),m({disengaged:true,dead:true})]
assert.equal(loading(row).length,1);assert(pinned(row,1,1));assert(!pinned(row,0,1));assert(!pinned([m({standby136:true,dead:true})],1,1),'a lost Merchant holds nobody')
assert.equal(evacuationScore(row,s=>s.hurt),225)
globalThis.bfgBench={}
const a=await loadGame('G newGame musterUnit defaultBuild buildPts buildWhy cmdOf mayDisengage hoistFlag vp evacuation wakeMerchant'.split(' '))
a.newGame();const g=a.G;Object.assign(g,{scen:'assault',printed:'fan60005',atk:0,auto:true,turn:2,phase:'move',terrain:[],ships:[],units:[],waves:[],salvos:[],blasts:[],cmd:[null,null]})
assert(a.evacuation())
g.build={lists:[]};const b=a.defaultBuild(0),t=a.defaultBuild(1);g.build.lists=[b,t]
assert.equal(a.buildWhy(b),'');assert.equal(a.buildWhy(t),'')
assert.equal(a.cmdOf(b).title,'Admiral Jallaque');assert.equal(a.cmdOf(b).rerolls,2);assert.equal(b.units[b.adm.u].ships[b.adm.s],'retribution')
assert(a.buildPts(b)<=1500);console.log('attacker',a.buildPts(b),b.units.map(u=>u.ships.join('+')).join(' · '),'| defender',a.buildPts(t),t.units.map(u=>u.ships.join('+')).join(' · '))
g.fleets=[{list:'armageddon'},{list:'merchantfleet'}]
const make=(team,cls)=>a.musterUnit(g.fleets[team],team,{name:cls+g.ships.length,ships:[[cls,cls+g.ships.length]]}).ships[0]
const flag=make(0,'retribution'),load=make(1,'trader62'),hero=make(1,'hero4');for(const [i,s] of [flag,load,hero].entries())Object.assign(s,{x:i*2-3,z:0,off:false,dead:false})
g.cmd[0]={ship:flag};a.hoistFlag();assert.equal(flag.name,'Blade Of Woe');assert(flag.honourBond&&flag.ups.includes('disc'))
load.evacuee=load.standby136=true
assert(a.mayDisengage(flag));assert(!a.mayDisengage(hero));load.standby136=false;assert(a.mayDisengage(hero));assert(a.mayDisengage(load))
const before=a.vp(1);load.disengaged=load.off=true;assert.equal(a.vp(1)-before,150);load.hp=1;assert.equal(a.vp(1)-before,75)
console.log('evacuation holds')
