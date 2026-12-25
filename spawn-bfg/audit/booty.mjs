// Capture the Hulk, Book of Nemesis p.55: bands, boarding the hulk, and who scores for the booty.
import assert from 'node:assert/strict'
import {draftStep,setupDraft} from '../draftPlay.js'
import {bootyScore,bootyZone} from '../booty.js'
import {sheets678} from '../fan678.js'
assert.equal(sheets678.find(r=>r.code==='90011').goal?.report,'booty')
assert.deepEqual([bootyZone(0)[0].z0,bootyZone(1)[0].z1],[4.5,-4.5]);assert.deepEqual(bootyZone(0,true),bootyZone(1))
const mk=(name,team,o={})=>({name,team,x:0,z:0,base:.2,hp:8,maxHp:8,weapons:[],...o})
const a=mk('a',0),b=mk('b',0),e=mk('e',0,{escort:true}),g={scen:'fan90011',turn:1,ships:[e,a,b],units:[]};let diff=0
setupDraft(g)
const step=(phase,s)=>draftStep(g,phase,0,{atk:0,alive:q=>!q.dead&&!q.off,msg(){},roll:()=>3,ld:()=>8,choose:()=>true,boardHulk:()=>diff},s,s&&{pts:[[0,0]]})
await step('move',e);assert(!e.search33);await step('move',a);await step('move',b);assert(a.search33&&!b.search33)
await step('end');assert(a.search33);diff=-2;await step('end');assert(!a.search33&&!a.booty&&a.hp===8)
diff=1;await step('move',a);await step('end');assert(a.booty&&g.booty.found);await step('move',b);assert(!b.search33)
const score=o=>[0,1].map(t=>bootyScore([{booty:true,team:0,...o}],t))
assert.deepEqual([score({}),score({off:true}),score({dead:true,bootyKiller:1}),score({dead:true,bootyKiller:-1}),score({dead:true,bootyKiller:0})],[[0,0],[500,0],[0,-400],[0,0],[-400,0]])
console.log('booty holds')
