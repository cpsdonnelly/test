// Every step a mission names on its sheet exists in the engine, and every step has a mission that uses it.
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {setupByCode} from '../sheetSetup.js'
import {fleetLimits} from '../fleetLimits.js'
import {fan678} from '../fan678.js'
globalThis.bfgBench={}
const G=await loadGame(['TURN_STEPS','SET_OUT_STEPS','WORLD_STEPS','MANIFESTS','DEPLOY_ZONES','DRESS_STEPS'],{simulation:true})
const sheets=Object.entries(setupByCode).map(([k,v])=>['fan'+k,v]),worlds=Object.entries(fleetLimits).map(([k,v])=>[k,v.world??{}])
function check(table,sources,field){
 const named=new Set()
 for(const [k,v] of sources)for(const s of [v[field]??[]].flat()){
  assert(fan678[k],k+' is not a mission');assert.equal(typeof G[table][s],'function',k+' names an unknown step: '+s);named.add(s)
 }
 assert.deepEqual(Object.keys(G[table]).filter(s=>!named.has(s)),[],table+' has steps no mission uses')
 return named.size
}
console.log([check('TURN_STEPS',[...sheets,...worlds],'turnStart'),check('SET_OUT_STEPS',sheets,'setOut'),check('WORLD_STEPS',sheets,'world'),check('MANIFESTS',sheets,'manifest'),check('DEPLOY_ZONES',sheets,'zones'),check('DRESS_STEPS',sheets,'dress')].join(' + ')+' steps, all named and used')
process.exit(0)
