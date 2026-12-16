import assert from 'node:assert/strict'
import {ruleIndex,RULES_N,GLOB_N,MINDS,VERSION} from '../learned/features.mjs'
import {epochOf} from '../learned/rules-epoch.mjs'
const modes=['std','bag','init','adj'],locked=new Set('purge strike assault navigate iyanden mach surprise136 alien135 pelu gauntlet hidden'.split(' '))
function draw(key){let n=2166136261;for(const c of 'mode/'+key)n=Math.imul(n^c.charCodeAt(0),16777619);return (Math.imul(n,1664525)+1013904223>>>0)>>>30}
export function mode582(r){assert.equal(VERSION,11);assert.equal(epochOf(r),28);assert.equal(r.rules,28);let id=r.ruleset&&!locked.has(r.scen)?draw(r.key):0
 if(r.ruleset)assert.deepEqual(r.ruleset,['b:cur','a:'+modes[id]],r.key)
 for(const [j,s] of r.snaps.entries()){
  assert.equal(s.g.mode??0,id);assert.equal(s.max,id?5:10);assert([0,1].includes(s.after));if(id){assert.equal(s.g.first,s.after);assert.equal(s.turn,j+1)}if(j)assert.notEqual(r.snaps[j-1].after,s.after)
 }return id}
export function axis582(glob,id){assert.equal(glob.length,GLOB_N);assert.equal(ruleIndex(glob),id);assert.equal(GLOB_N,7+2*(1+MINDS.length)+RULES_N);assert.deepEqual(glob.slice(-RULES_N),Array.from({length:16},(_,j)=>+(j===0||j===8+id)))}
