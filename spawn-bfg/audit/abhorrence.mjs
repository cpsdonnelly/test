// The Fate of the Abhorrence, Fanatic Online 34 p.1-2: the printed towing table, relief force, tow, tug handover and prize.
import assert from 'node:assert/strict'
import {abhor,abhorReport,abhorScore,abhorZone,onStation,reliefEdges,towRate} from '../abhorrence.js'
import {draftStep,setupDraft} from '../draftPlay.js'
import {printedRosters} from '../printedRosters.js'
import {sheets678} from '../fan678.js'
assert.equal(sheets678.find(r=>r.code==='90403').goal?.stop,'abhor');assert.equal(abhor.hits,4)
const cr=(speed=20)=>({cls:'c'+speed,speed}),big={cls:'b',speed:20,large:true},esc=k=>({cls:k,speed:25,escort:true}),n=(k,f)=>Array.from({length:k},f)
assert.deepEqual([[],[big],[cr()],[cr(),cr()],[cr(),cr(25)],[esc('a')],[esc('a'),esc('a')],[esc('a'),esc('b')],n(3,()=>esc('a')),[esc('a'),esc('a'),esc('b'),esc('b')]].map(towRate),[0,.5,.25,1,.25,0,.5,0,1,1])
const {atk,def}=printedRosters.abhorrence,hulls=f=>f.rows.reduce((k,r)=>k+r[3].length,0)
assert.deepEqual([hulls(atk),hulls(def)],[20,16])
assert.deepEqual(def.rows.filter((_,i)=>onStation(def.rows.map(()=>1),true)[i]).map(r=>r[0]),['Crown of Steel','Gothic','Lunar','Swords'])
assert.deepEqual(onStation([100,300,200,400],false),[false,false,false,true])
assert.equal(reliefEdges().length,3);assert(!reliefEdges().some(z=>z.z1<0));assert(abhorZone(0,0)[0].x0>abhorZone(1,0)[0].x1)
const mk=(name,team,x)=>({name,cls:'t',team,x,z:abhor.z,yaw:0,base:.16,speed:20,hp:8,weapons:[]})
const a=mk('a',0,0),b=mk('b',0,.2),e=mk('e',1,.1),g={scen:'fan90403',turn:1,ships:[a,b,e],units:[]}
setupDraft(g)
const step=(team,s)=>draftStep(g,'move',team,{atk:0,alive:q=>!q.dead&&!q.off,msg(){},choose:()=>true},s,{pts:[[0,0]]})
await step(0,a);await step(0,b);await step(1,e);assert(a.tow40&&b.tow40&&!e.tow40)
a.x+=2;await step(0,a);assert(Math.abs(g.abhor.x-2)<1e-9&&Math.abs(b.x-2.2)<1e-9&&b.moved)
a.dead=b.dead=true;e.x=2;await step(1,e);assert(e.tow40)
assert.deepEqual([abhorScore({end:'towed',by:1},1),abhorScore({end:'towed',by:1},0),abhorScore({end:'lost',by:1},1)],[500,0,0])
assert.match(abhorReport({end:'fallen'}),/planet/)
console.log('abhorrence holds')
