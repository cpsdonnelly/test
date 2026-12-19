/* Fleet choices, capability checks and isolation of editable squadron templates.
   Optional prior world snapshot: compare the real builder and caller-visible errors. */
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
import {loadGame} from './loadgame.mjs'
import {setupByCode} from '../sheetSetup.js'
import {scenarioRules} from '../scenarioHooks.js'
import {sheetStarter,presetVerdict,escortBounds} from '../missionMuster.js'
import {capacityPoints,escortRules} from '../rules.js'
const keys=Object.values(setupByCode).map(plan=>plan.muster).filter(Boolean)
assert.equal(new Set(keys).size,6)
const get=scen=>scenarioRules({scen})
const range=Object.freeze({esc:[1,9]})
assert.deepEqual(escortBounds(get('clash'),range),[2,6])
assert.deepEqual(escortBounds(get('fleet'),range),range.esc)
for(const n of [1,2,3,4,5,6,7,8,9,10]){
 assert.equal(get('hidden').capacityLimit(n,true),undefined)
 assert.equal(get('hidden').capacityLimit(n,false),Math.floor(n/2)*100)
 assert.equal(get('gauntlet').capacityLimit(n,true),Math.ceil(n/2)*100)
 assert.equal(get('gauntlet').capacityLimit(n,false),capacityPoints(n))
}
for(const atk of [0,1])for(const team of [0,1]){
 for(const key of [...keys,'blockade']){
  const a=sheetStarter(key,team,atk),saved=structuredClone(a),b=sheetStarter(key,team,atk)
  assert.equal(a.team,team);assert.ok(a.units.length)
  assert.deepEqual(a,b);a.units[0].ships.pop();a.units.pop();assert.deepEqual(b,saved)
  assert.equal(!!sheetStarter(key,team,atk,'other'),key==='thebes')
 }
 const thebes=sheetStarter('thebes',team,atk)
 const ctx={lists:{[thebes.list]:{ships:thebes.units.flatMap(u=>u.ships)}},isEsc:()=>true,buildPts:()=>escortRules.points}
 assert.equal(presetVerdict('thebes',thebes,atk,ctx),null)
 assert.match(presetVerdict('thebes',thebes,atk,{...ctx,buildPts:()=>escortRules.points+1}),/exceeds/)
 for(const key of ['light','raiders']){
  const b=sheetStarter(key,team,atk)
  assert.equal(presetVerdict(key,b,atk,ctx),null)
  b.units.reverse();assert.equal(!!presetVerdict(key,b,atk,ctx),key==='light')
  b.units[0].ships.pop();assert.ok(presetVerdict(key,b,atk,ctx))
 }
}
const rear=get('rear'),points={h:25}
const withReserve=n=>({units:[{ships:['h','h','h']},{ships:Array(n).fill('h')}]})
assert.equal(rear.reserveError(withReserve(1),points,100),undefined)
assert.ok(rear.reserveError(withReserve(0),points,100))
console.log('Fleet contracts: seat, squadron copies, hold rounding, escort limits, reserves and preset order')

globalThis.bfgBench={}
const exports='newGame G defaultBuild buildWhy buildPts scenarios187 LISTS LIMIT_'.split(' ')
const engine=await loadGame(exports)
function deterministic(fn){
 const saved=Math.random
 let state=71
 Math.random=()=>((state=Math.imul(state,1664525)+1013904223)>>>0)/4294967296
 try{return fn()}finally{Math.random=saved}
}
const choices={fleet:['gothic','incursion','merchantfleet','gestating','craftworld','greentide'],
 breaker:['expedition','hivefleet','gestating'],hidden:['harvest']}
const defaults=['clash','chance','purge','domination','strike','escalation','daemon131','spaceport','breaker',
 'fleet','surprise136','iyanden','alien135','fan10241','fan40102','fan40002','fan40003','fan40007','fan40008']
function snapshot(a){
 const result={}
 function start(scen,atk){a.newGame();Object.assign(a.G,{scen,atk,auto:false,mode:0,turn:1})}
 for(const atk of [0,1])for(const team of [0,1]){
  function take(scen,list){
   start(scen,atk)
   const b=a.defaultBuild(team,list,!!list)
   result[[scen,atk,team,list].join('/')]=structuredClone([b,a.LIMIT_(team),a.buildPts(b),a.buildWhy(b)])
  }
  for(const scen of defaults)take(scen)
  for(const [scen,lists] of Object.entries(choices))for(const list of lists)take(scen,list)
 }
 start('fleet',0)
 for(const list of choices.fleet){
  const b=a.defaultBuild(0,list,true),copy=structuredClone(b),g=a.G
  result['library/'+list]=a.scenarios187(b)
  assert.equal(a.G,g);assert.deepEqual(b,copy)
 }
 return result
}
const after=deterministic(()=>snapshot(engine))
const path=process.env.MUSTER_PRIOR
if(path){
 const root=process.cwd();process.chdir(resolve(path))
 try{
  const previous=await loadGame(exports)
  const before=deterministic(()=>snapshot(previous))
  for(const [key,v] of Object.entries(before))assert.deepEqual(after[key],v,key)
  console.log('Prior and current builder outputs match:',Object.keys(after).length)
 }finally{process.chdir(root)}
}else console.log('Builder cases exercised:',Object.keys(after).length)
