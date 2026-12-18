// From the world root, as part of the consolidated offline checks. Expected rules, not snapshots.
import assert from 'node:assert/strict'
import { loadGame } from './loadgame.mjs'
globalThis.bfgBench = {}
const a = await loadGame('G newGame LISTS reservePool resKind checkReserve buildWhy buildPts fleetOf musterUnit'.split(' '))
let passed = 0, failed = 0
function roster(team, hulls, list='explorator') {
  return {team,list,cmd:false,units:hulls.map(c=>({ships:[c],up:[]}))}
}
const trio = ['mlunar','mgothic','mtyrant']
const mech = [7,8,8,9,9,9], marine = [8,8,9,9,10,10], navy = [6,7,7,8,8,9]
for (const team of [0,1]) {
  function test(label, fn) {
    try {
      a.newGame()
      Object.assign(a.G,{auto:true,scen:'fleet',atk:0})
      fn()
      passed++
    } catch (e) {
      failed++
      console.error(`1055 seat ${team} / ${label}`,e.stack)
    }
  }
  // XR02:123. No native duplicates, no borrowing the entire Crusade or Chaos catalogues.
  for(const c of ['lunar','smstrike','smbarge','bast499','cit499']) test(`reserve menu ${c}`,()=>{
    const pool = a.reservePool(roster(team,[]))
    assert.equal(pool.filter(k=>k===c).length,1)
  })
  test('native and unrelated hulls absent',()=>{
    const pool=a.reservePool(roster(team,[]))
    assert.deepEqual(pool.filter(c=>a.LISTS.explorator.ships.includes(c)||['murder','pk102'].includes(c)),[])
  })
  // Ratio layer only. Positive rows alone could falsely pass with a missing pool.
  for(const [k,native,visitor] of [
    ['cruiser','mlunar','smstrike'],['cruiser','mgothic','lunar'],
    ['battleship','mretribution','smbarge'],['cruiser','mlunar','bast499'],['cruiser','mlunar','cit499']
  ]) {
    test(`class ${visitor}`,()=>assert.deepEqual([a.resKind(native),a.resKind(visitor)],[k,k]))
    for(const [n,extra,allowed] of [[2,[],false],[3,[],true],[2,['sword','sword'],false],[3,[visitor],false],[6,[visitor],true]]) {
      test(`${n} ${native} + ${visitor} + ${extra.join('/')||'nothing'}`,()=>{
        const b=roster(team,[...Array(n).fill(native),visitor,...extra])
        const reason=a.checkReserve(b)
        assert.equal(!reason,allowed,reason||'no reserve objection')
      })
    }
  }
  test('one shared cruiser allowance across origins',()=>{
    assert.ok(a.checkReserve(roster(team,[...trio,'smstrike','lunar'])))
  })
  test('barge cannot spend cruiser allowance',()=>{
    assert.ok(a.checkReserve(roster(team,[...trio,'smbarge'])))
  })
  // Fleet Battle legality, not Chance's separate whitelist. Keep these below the Archmagos threshold.
  for(const visitor of ['mlunar','smstrike','lunar','murder']) test(`whole roster ${visitor}`,()=>{
    const b=roster(team,[...trio,visitor])
    const pts=a.buildPts(b)
    assert.ok(pts>645 && pts<1000,`unexpected fixture price ${pts}`)
    if(visitor==='smstrike')assert.equal(pts,790)
    const reason=a.buildWhy(b)
    if(visitor==='murder')assert.ok(reason,'Chaos cruiser admitted')
    else assert.ok(!reason,reason)
  })
  // Exercise the actual builder conversion independently of buildWhy, even while it rejects reserves.
  for(const [cls,fac,table] of [['mlunar','mechanicus',mech],['smstrike','marines',marine],['lunar','imperial',navy]]) {
    for(let face=1;face<=6;face++) test(`crew ${cls} die ${face}`,()=>{
      const f=a.fleetOf(roster(team,[...trio,cls]))
      const u=f.units.find(v=>v.slot80===3)
      assert.equal(u.ships[0][0],cls)
      const saved=Math.random
      let s
      try {
        Math.random=()=>(face-.5)/6
        s=a.musterUnit(f,team,u).ships[0]
      } finally {Math.random=saved}
      assert.deepEqual([s.team,s.cls,s.faction,s.ld,s.crew80],[team,cls,fac,table[face-1],table[face-1]])
    })
  }
  test('reverse permission: Gothic can draw a Mechanicus Lunar',()=>{
    const b=roster(team,['lunar','gothic','tyrant','mlunar'],'gothic')
    assert.ok(a.reservePool(b).includes('mlunar'))
    assert.ok(!a.checkReserve(b))
  })
  test('Bakka keeps native Mechanicus substitutions',()=>{
    const b=roster(team,['mlunar'],'bakka')
    assert.ok(a.LISTS.bakka.ships.includes('mlunar'))
    assert.ok(!a.reservePool(b).includes('mlunar'))
    assert.ok(!a.checkReserve(b))
  })
}
console.log('XR02 Explorator reserves 1055',{passed,failed})
if(failed)process.exitCode=1
