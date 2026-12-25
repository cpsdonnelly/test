// Looting the Hulk, Warp Rift 28 p.18-19: zones, scoring, searching, the fight aboard, towing and drifting.
import assert from 'assert/strict'
import {draftStep,setupDraft} from '../draftPlay.js'
import {hulkSpot,lootScore,raceZones,raidZone,shareAreas,watchAreas} from '../hulkLoot.js'
import {allowanceFor,deploymentBudget22} from '../agreedPoints.js'
import {sheets678} from '../fan678.js'
const gap=(z,p)=>Math.hypot(Math.max(z.x0-p.x,0,p.x-z.x1),Math.max(z.z0-p.z,0,p.z-z.z1))
for(const t of [0,1])assert.equal(gap(raceZones(t)[0],hulkSpot(true)),4)
assert(gap(raidZone,hulkSpot(false))>=6)
for(const z of Object.values(watchAreas).flat()){assert(gap(z,hulkSpot(false))>=8);assert(z.x0>=0)}
assert.deepEqual(shareAreas([100,300,200,50]),[3,1,2,3])
assert.deepEqual(['90001','90006'].map(c=>sheets678.find(r=>r.code===c).goal?.report),['salvage','perimeter'])
async function game(scen,atk=0){
 const mk=(name,team)=>({name,team,x:0,z:0,yaw:0,base:.2,hp:8,maxHp:8,weapons:[]}),a=mk('a',0),b=mk('b',1),g={scen,turn:1,ships:[a,b],units:[]};let dice=[]
 setupDraft(g);const h=g.perimeter33;a.x=b.x=h.x
 const step=(phase,team,s,yes=()=>true,guns)=>draftStep(g,phase,team,{atk,alive:q=>!q.dead&&!q.off,crew:()=>0,msg(){},kill:q=>{q.dead=true},roll:()=>dice.shift()??6,ld:()=>8,choose:(q,t)=>yes(t),hulkGuns:guns&&(()=>4),hulkFire:guns&&(()=>guns)},s,s&&{pts:[[s.x,s.z]]})
 return {g,h,a,b,step,roll:(...v)=>dice=v}
}
const board=t=>!/Tow/.test(t)
{ /* 5+, then 4+ and 3+ after failures; a find resets it; the second find rolls for "no more". */
 const {h,a,step,roll}=await game('fan90001');await step('move',0,a,board);assert(a.search33)
 roll(4);await step('end',0,null,board);assert.equal(a.need33,4);roll(3);await step('end',0,null,board);assert.equal(a.need33,3)
 roll(3);await step('end',0,null,board);assert.deepEqual([a.tech33,a.need33,h.exhausted],[1,5,false])
 roll(5,1);await step('end',0,null,board);assert.deepEqual([a.tech33,h.exhausted,a.search33],[2,true,false])
 a.disengaged=true;assert.equal(lootScore([a],h,0),100);a.dead=true;assert.equal(lootScore([a],h,0),0)}
{ /* Two crews: no search that turn, the loser becomes a hulk and its tech changes hands. */
 const {g,a,b,step,roll}=await game('fan90001');await step('move',0,a,board);a.tech33=2;await step('move',1,b,board);assert(a.search33&&b.search33)
 roll(3,3);await step('end',1,null,board);assert(!a.dead&&!b.dead);roll(6,1,6);g.turn++;await step('end',1,null,board);assert(a.dead&&b.tech33===2)}
{ /* Tow, lose the tug, drift, and stop when boarded. */
 const {h,a,b,step}=await game('fan90001');await step('move',0,a);assert(a.towing33);a.z=-1;await step('move',0,a);assert.equal(h.z,-1)
 a.dead=true;b.x=5;await step('shoot',1);assert.equal(h.z,-1);await step('shoot',0);assert.equal(h.z,-2)
 b.x=h.x;b.z=h.z;await step('move',1,b,board);assert(b.search33&&h.drift==null)}
{ const {h,a,step,roll}=await game('fan90001');await step('move',0,a);h.towedOff=h.off=a.edge33=a.off=true;roll(4);await step('move',0,a);assert.equal(lootScore([a],h,0),300)}
{ /* Option B: the defender can't fire on the hulk while the guard lives, nor search or tow; eight hits destroy it. */
 const {h,a,b,step}=await game('fan90006');b.guard33=true;await step('shoot',1,null,undefined,5);assert.equal(h.hp,8);b.guard33=false
 await step('move',1,b);assert(!b.towing33&&!b.search33);await step('shoot',1,null,undefined,5);assert.equal(h.hp,3);await step('shoot',1,null,undefined,5);assert(h.destroyed)}
/* "Up to half the defending fleet's points", also when nobody has touched the points. */
assert.deepEqual([true,false].map(a=>allowanceFor('fan90006',deploymentBudget22('fan90006'),a)),[500,1000])
console.log('hulk loot holds')
