// Pursuit at Resvar Six, Fanatic Magazine 1 p.26-27: fleets, late survivors, the Demiurg run and the renown lines.
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {lateNeed,mended,resvarBonus,survivorRows,tradersIssue,witnesses} from '../resvar.js'
assert.deepEqual([1,2,3,4,7,9].map(lateNeed),[null,6,5,4,1,1])
assert.equal(tradersIssue(['strong499','explorer4']),'');assert.equal(tradersIssue(['bast499','bast499']),'')
for(const bad of [[],['bast499'],['strong499','bast499'],['strong499','strong499']])assert(tradersIssue(bad))
const d=(o={})=>({team:1,cls:'strong499',demi499:true,hp:10,maxHp:10,...o}),c=(o={})=>({team:0,cls:'lunar',hp:8,maxHp:8,...o}),hurt=s=>s.hp<=s.maxHp/2
const b=(...q)=>resvarBonus(q,0,hurt)
assert.equal(b(d({escaped:true,hp:2}),c()).text,'Defender’s Major Victory','a crippled Stronghold still counts')
assert.equal(b(d({escaped:true}),c({sawDemiurg:true})),null);assert(b(d({escaped:true}),c({sawDemiurg:true,dead:true})))
assert.equal(b(d({dead:true}),c({sawDemiurg:true})).renown,1);assert.equal(b(d({dead:true}),c({sawDemiurg:true,fledEdge:true})).renown,2)
assert(b(d({escaped:true}),d({dead:true})));assert.equal(b(d({escaped:true,hp:3}),d({dead:true})),null)
const away=(a,q)=>a.x-q.x
assert.equal(witnesses([d({x:0}),c({x:30}),c({x:31}),c({x:5,escort:true})],0,(a,q)=>Math.abs(away(a,q))).length,1)
const row=survivorRows([{team:0,name:'Explorer',ships:[{cls:'explorer4',hp:5,maxHp:12}]},{team:0,name:'Orcas',escort:true,ships:[1,2,3,4].map(i=>({cls:'orca4',name:'O'+i,hp:1,maxHp:1}))},{team:1,name:'Navy',ships:[c()]}],0)
assert.deepEqual(row.map(r=>r.ships.length),[1,3]);assert.equal(survivorRows([{team:0,name:'Orcas',escort:true,ships:[{cls:'orca4',hp:1,maxHp:1}]}],0).length,0)
assert.equal(mended({hp:5,max:12},false,2),7);assert.equal(mended({hp:12,max:12},false,2),12)
globalThis.bfgBench={}
const a=await loadGame('G newGame musterUnit defaultBuild buildPts buildWhy mayDisengage zonesOf resvarTurn exitTravel canOrder missionPlan keepSurvivors layResvar lateSurvivors beaconTurn'.split(' '))
a.newGame();const g=a.G;Object.assign(g,{scen:'fan80211',atk:0,auto:true,turn:2,phase:'move',terrain:[],ships:[],units:[],waves:[],salvos:[],blasts:[],cmd:[null,null]})
assert(a.missionPlan().resvar);g.build={lists:[]};const x=a.defaultBuild(0),t=a.defaultBuild(1);g.build.lists=[x,t]
for(const q of [x,t])console.log(a.buildPts(q),q.list,q.cmd,q.units.map(u=>u.ships.join('+')).join(' · '))
assert.equal(a.buildWhy(x),'');assert.equal(a.buildWhy(t),'');assert(!x.cmd);assert(a.buildPts(x)<=1000&&a.buildPts(t)<=2000)
g.fleets=[{list:'gothic'},{list:'merchantfleet'}]
const make=(team,cls,at)=>Object.assign(a.musterUnit(g.fleets[team],team,{name:cls,ships:[[cls,cls]]}).ships[0],{x:at,z:0,off:false})
const boat=make(1,'strong499',-4),navy=make(0,'lunar',-8),tau=make(1,'explorer4',8);boat.quest=1
assert(!a.mayDisengage(boat));assert(a.mayDisengage(navy));assert(a.canOrder(tau));tau.ordersGone=2;assert(!a.canOrder(tau))
const z=a.zonesOf(1,boat.unit)[0];assert.equal(z.x1,-3);assert(a.zonesOf(1,tau.unit)[0].x0>=7);assert(a.zonesOf(0,navy.unit)[0].x1<=-7.5)
boat.hp=4;a.resvarTurn(1);assert(boat.retreat508,'crippled: straight for the far edge');assert(a.exitTravel(boat)<.5)
/* The whole path: Hydrass ends, its Tau are kept, and they are offered here. */
globalThis.bfgBench=undefined
const old={list:'merchantfleet'},veteran=a.musterUnit(old,0,{name:'Vash’ya',ships:[['explorer4','Vash’ya']]}),fallen=a.musterUnit(old,0,{name:'Lost',ships:[['hero4','Lost']]})
Object.assign(g,{scen:'fan90406',atk:0,auto:false,units:[veteran,fallen]});veteran.ships[0].hp=4;veteran.ships[0].crit.engine=1;fallen.ships[0].dead=true
assert.equal(a.missionPlan().keepFor,'hydrass');a.keepSurvivors()
Object.assign(g,{scen:'fan80211',atk:0,ships:[boat,navy,tau],units:[boat.unit,navy.unit,tau.unit],phase:'terrain',prompt:null})
const laid=a.layResvar();for(let i=0;i<50&&!g.prompt;i++)await new Promise(r=>setTimeout(r,5))
assert.match(g.prompt.body,/^1 Tau ships lived/);g.prompt.res(true);await laid
const late=g.beacons[0],back=late.us[0].ships[0];assert.equal(late.us.length,1);assert(back.hp>=5&&back.hp<=6,'D2 hits mended');assert.equal(back.crit.engine,0);assert(back.off&&late.us[0].reserve);assert.equal(back.team,1)
g.turn=8;assert(a.lateSurvivors(late),'certain by turn seven');assert(!a.canOrder(Object.assign(back,{off:false})))
console.log('resvar holds');process.exit(0)
