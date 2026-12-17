// Offline only. From the game root, include with the consolidated audit batch.
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'

globalThis.bfgBench={}
const a=await loadGame('G newGame muster PRESETS upWhy buildPts bayN launchCraft reload46 strike69'.split(' '))
const changed={mars:'gothic',dominion:'bakka',dictator:'gothic',defiant:'armageddon',mdictator:'explorator',mdefiant:'explorator',rtcarrier:'expedition',escort501:'gothic'}
const optional={emperor:'gothic',oberon:'armageddon',exorcist396:'bastion',astra354:'bakka'}
const chaos={styx:'incursion',devastation:'incursion',despoiler:'incursion'}
const mech={memperor472:'explorator',moberon472:'explorator'}
const all={...changed,...optional,...chaos,...mech}
const leaks=[]
let launches=0
function setup(cls,up=[],scen='fleet',atk=1){
  a.newGame()
  const g=Object.assign(a.G,{scen,atk,auto:true,phase:'shoot'})
  const b={list:all[cls],team:0,cmd:false,units:[{ships:[cls],up}]}
  const fleet=(list,c,fit)=>({list,units:[{name:c,ships:[[c,c]],up:fit}]})
  a.muster([fleet(b.list,cls,up),fleet('gothic','lunar',[])])
  const [s,t]=g.ships
  Object.assign(s,{off:false,x:0,z:0})
  Object.assign(t,{off:false,x:3,z:0,armor:6,armorRear:6,armorFront:6})
  assert(a.bayN(s)>0,cls+' must have an operational deck')
  return {s,t,b}
}
function mixes(s,boats,label){
  const n=a.bayN(s),options=a.PRESETS(n,s)
  for(const m of options)assert.equal(m.length,n,label+' wave strength')
  const kinds=[...new Set(options.flat())].sort().join('')
  assert.equal(kinds,boats?'ABF':'BF',label+' craft types')
  for(const k of kinds)assert(options.some(m=>m.every(v=>v===k)),label+' pure '+k)
  if(n>1)assert(options.some(m=>m.includes('B')&&m.includes('F')),label+' escort mix')
  return options
}
function exercise(cls,fit,boats){
  const label=cls+(fit?' +ab85':'')
  const {s,t,b}=setup(cls,fit?['ab85']:[])
  if(!fit)assert.equal(!a.upWhy(b,0,'ab85'),cls in optional,label+' fitting eligibility')
  const options=mixes(s,boats,label)
  s.braced=1
  mixes(s,boats,label+' braced')
  s.braced=0
  for(const mix of options){
    const w=a.launchCraft(s,mix,{ship:t})
    assert(w&&a.G.waves.includes(w),label+' launch '+mix.join(''))
    assert.deepEqual([...w.sq].sort(),[...mix].sort(),label+' payload')
    assert.equal(a.bayN(s),0,label+' spent')
    assert.equal(a.launchCraft(s,mix,{ship:t}),null,label+' double launch')
    // Separate diagnostic: AI post-launch remapping is outside C7's preset change.
    if(!boats&&mix.every(k=>k==='B')){
      a.strike69(w,t)
      if(w.sq.includes('A'))leaks.push(cls)
    }
    a.G.waves.length=0
    a.reload46(s)
    assert.equal(a.bayN(s),mix.length,label+' reload')
    launches++
  }
  return {ship:s.pts,roster:a.buildPts(b)}
}
for(const cls of Object.keys(all)){
  const base=exercise(cls,false,cls in chaos)
  if(cls in optional){
    const bought=exercise(cls,true,true)
    for(const key of ['ship','roster'])assert.equal(bought[key]-base[key],5,cls+' '+key+' upgrade')
  }
}
// Scenario permission is per side, not global. Also exercise the boat surcharge credit.
for(const cls of ['mars','emperor']){
  const defender=setup(cls,[],'fan60211',1).s
  mixes(defender,false,cls+' defending')
  const attacker=setup(cls,[],'fan60211',0).s
  mixes(attacker,true,cls+' attacking')
  assert.equal(attacker.pts-defender.pts,5*a.bayN(attacker),cls+' scenario fee')
  if(cls==='emperor')assert.equal(setup(cls,['ab85'],'fan60211',0).s.pts,attacker.pts,'avoid double billing')
}
const mars=setup('mars',['tbay']).s
assert.deepEqual([...new Set(a.PRESETS(a.bayN(mars),mars).flat())].sort(),['B','F','T'],'torpedo bombers do not unlock boats')
const loot=setup('dictator').s
loot.looted=true
assert.deepEqual([...new Set(a.PRESETS(a.bayN(loot),loot).flat())].sort(),['A','O'],'looted deck uses Ork craft')
console.log('C7 presets/fits:',Object.keys(all).length,'hulls,',launches,'launches; AI post-launch A conversions (diagnostic):',leaks.join(', ')||'none')
assert.deepEqual(leaks,[],'illegal AI conversions')
