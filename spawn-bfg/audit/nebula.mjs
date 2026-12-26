/* Into the Nebula: results, subplots, Lysander's own re-rolls, the spacing and the clouds. */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {crowds,dutyRoll,nebulaVerdict,subplots} from '../nebula.js'
const v=(o)=>nebulaVerdict({through:false,spied:false,duty:false,signals:false,vendetta:false,...o},0)
assert.deepEqual(v({through:true,duty:true,signals:true}),{side:0,text:'Attacker · heroic victory'})
assert.equal(v({through:true,duty:true}).text,'Attacker · marginal victory');assert.equal(v({}).text,'Defender · marginal victory')
assert.equal(v({spied:true,vendetta:true}).text,'Defender · heroic victory')
for(const tie of [{spied:true},{through:true,spied:true,vendetta:true,duty:true,signals:true}])assert.equal(v(tie).side,null)
assert(crowds({speed:20},19)&&!crowds({speed:25},5)&&!crowds({speed:20},20))
assert.deepEqual([1,2,3].map(n=>dutyRoll(()=>n,()=>2)),[{hits:2,duty:false},{hits:0,duty:true},{hits:0,duty:false}])
const s=(o)=>({team:0,pts:100,hp:8,maxHp:8,...o}),hurt=q=>q.hp<=q.maxHp/2
const p=subplots([s({breaksFree:true,escaped:true,hp:2}),s({vendetta:true}),s({escort:true,dead:true}),s({escort:true}),s({team:1,dead:true,pts:250})],0,hurt)
assert.deepEqual(p,{through:true,spied:false,duty:true,signals:true,vendetta:false},'a crippled Venturer still counts')
globalThis.bfgBench={}
const a=await loadGame('G newGame defaultBuild buildPts buildWhy fleetOf muster seatNebula layNebula zonesOf rerollOK distCm escapeDirection missionPlan CLASSES LISTS'.split(' '))
for(const atk of [0,1]){
 a.newGame();const g=a.G;Object.assign(g,{scen:'fan80126',atk,auto:true,build:{lists:[]},terrain:[]})
 assert(a.missionPlan().nebulaRun)
 const b=[a.defaultBuild(0),a.defaultBuild(1)];for(const q of b)assert(!a.buildWhy(q),a.buildWhy(q));assert(b[atk].units.some(u=>u.ships.includes('hawking')))
 console.log(atk,b.map(q=>q.list+' '+a.buildPts(q)).join(' / '))
 a.muster(b.map(q=>a.fleetOf(q)));const before=g.cmd[1-atk].rerolls;a.seatNebula()
 const run=g.ships.find(q=>q.venturer),flag=g.cmd[atk].ship,far=g.ships.find(q=>q.team===atk&&q!==run&&q!==flag&&q.unit!==flag.unit)
 assert.equal(run.wingCmd255.rerolls,2);assert.equal(run.ld,9);assert(flag.vendetta);assert.equal(g.cmd[1-atk].rerolls,before+1);assert.equal(a.escapeDirection(run),2)
 for(const q of g.ships)q.off=false
 Object.assign(flag,{x:0,z:5});Object.assign(run,{x:8,z:5})
 for(const q of far.unit.ships)Object.assign(q,{x:-8,z:5});assert(!a.rerollOK(atk,far),'out of signal')
 Object.assign(far,{x:2,z:5});assert(a.rerollOK(atk,far),'in signal');assert(a.rerollOK(atk,run),'Lysander answers for himself')
 const A=a.zonesOf(atk),D=a.zonesOf(1-atk);assert.equal(A.length,1);assert(A[0].z0>4.4&&A[0].z1<=6);assert.equal(D.length,3);assert(D.every(z=>z.z1<=0.001))
 a.layNebula();const n=g.terrain.filter(t=>t.kind==='cloud');assert(n.length>=1&&n.length<=6&&n.every(t=>t.z<-4.5));console.log('clouds',n.length)
}
console.log('nebula holds');process.exit(0)
