#!/usr/bin/env node
// Run from the world root with the other offline audits. No source edits.
import assert from 'node:assert/strict'
import { loadGame } from './loadgame.mjs'
globalThis.bfgBench = {}
const a = await loadGame('G newGame CLASSES musterUnit facTurn shipPts crippled speedM portN halves output cmdLd inBlast threat48'.split(' '))
const results = {pass:0, discrepancy:0, error:0}
async function row(name, exercise) {
  try {
    a.newGame()
    Object.assign(a.G,{auto:true,scen:'chance',atk:0})
    await exercise(a.G)
    results.pass++
  } catch (err) {
    results.error++
    console.error('FAIL',name,err.stack)
  }
}
function hull(team,cls,list='harvest',ld=6) {
  const u={name:cls,ships:[[cls,cls]]}
  const s=a.musterUnit({list,units:[u]},team,u).ships[0]
  Object.assign(s,{ld,off:false,z:team?-4:4})
  assert(a.G.ships.includes(s))
  return s
}
// Controlled point totals isolate the +1 from the independent +2, not roster legality.
const openers=[
  ['ordinary','lunar','gothic',false,0],
  ['dormant fortress','dormant490','gothic',false,0],
  ['activated fortress','blackstone','crusade13',false,1],
  ['Planet Killer','pk102','crusade13',false,1],
  ['Proteus','proteus506','hivefleet',false,1],
  ['Space Hulk','chulk96','greentide',false,1],
  ['reserve Planet Killer','pk102','crusade13',true,0]
]
for(const team of [0,1]) {
  for(const [label,cls,list,off,extra] of openers) for(const advantage of [0,1]) {
    const id=`seat ${team} / ${label} / enemy +${advantage}pt`
    await row(id,async G=>{
      const s=hull(team,'scythe',undefined,advantage?7:9)
      const enemy=hull(1-team,cls,list)
      if(label==='Space Hulk')assert.match(enemy.title,/space hulk/i)
      if(label==='Planet Killer')assert.match(enemy.title,/planet killer/i)
      enemy.off=off
      if(off)hull(1-team,'lunar','gothic').pts=1000+advantage
      s.pts=1000;enemy.pts=1000+advantage
      await a.facTurn(team)
      const base=advantage?3:1
      const actual=[G.alert[team],!!s.woke,a.shipPts(s)]
      const expected=[base+extra,!!extra,extra?2000:1000]
      // Keep the exact missing-bonus signature visible without masking other failures.
      if(extra && cls!=='blackstone' && actual[0]===base) {
        assert.deepEqual(actual,[base,false,1000])
        console.warn('OPEN XR10:27',id,{actual,expected})
        results.discrepancy++;results.pass--
      } else assert.deepEqual(actual,expected)
    })
  }
  for(const [alert,ld] of [[1,10],[2,9],[3,8],[4,7],[5,3]]) for(const below of [0,1]) {
    await row(`seat ${team} / alert ${alert} / Ld ${ld-below}`,async G=>{
      const s=hull(team,'scythe',undefined,ld-below), e=hull(team,'jackal')
      const capital=a.shipPts(s), escort=a.shipPts(e)
      assert(capital>0 && escort>0)
      assert(s.sleep && a.crippled(s) && !e.sleep && !a.crippled(e))
      assert.equal(a.speedM(s),2.5)
      assert.equal(a.portN(s),1)
      assert.equal(a.portN(e),1)
      G.alert=[alert,alert]
      await a.facTurn(team)
      const awake=alert===5||!below
      assert.equal(!!s.woke,awake)
      assert.equal(a.crippled(s),!awake)
      assert.equal(a.speedM(s),awake?3:2.5)
      assert.equal(a.shipPts(s),capital*(awake?2:1))
      assert.equal(a.portN(s),awake?3:1)
      assert(!e.sleep && !e.woke);assert.equal(a.shipPts(e),escort)
      if(awake){
        G.turn++;s.ld=2
        await a.facTurn(team)
        assert(s.woke && !s.sleep);assert.equal(a.shipPts(s),2*capital)
      }
    })
  }
  await row(`seat ${team} / immunity and Enemy Contacts`,async G=>{
    const s=hull(team,'scythe',undefined,9),q=hull(1-team,'lunar','gothic',9)
    G.rad=2;G.blasts=[s,q].map(({x,z})=>({x,z}))
    assert(!a.inBlast(s) && a.inBlast(q))
    assert.equal(a.cmdLd(q,false,true),6)
    assert.equal(a.cmdLd(s,false,true),9)
    G.alert=[1,1];await a.facTurn(team);assert(s.sleep)
    G.turn++;q.order='lock'
    assert.equal(a.cmdLd(s,false,true),10)
    await a.facTurn(team);assert(s.woke)
  })
  await row(`seat ${team} / attribution and cap`,async G=>{
    const s=hull(team,'jackal'),q=hull(1-team,'lunar','gothic')
    G.alert=[1,1]
    a.threat48(s,s);a.threat48(s,null);a.threat48(q,s)
    assert.deepEqual(G.alert,[1,1])
    for(const next of [2,3,4,5,5]){a.threat48(s,q);assert.equal(G.alert[team],next);assert.equal(G.alert[1-team],1)}
  })
  await row(`seat ${team} / portal rounding vs direct fire`,async G=>{
    const s=hull(team,'scythe',undefined,10)
    G.alert=[1,1];await a.facTurn(team)
    for(const [hp,order,braced,portal,normal] of [[8,'lock',0,3,3],[8,'aaf',0,1,2],[8,null,1,1,2],[4,null,0,1,2],[4,'ctnh',0,0,1]]) {
      Object.assign(s,{hp,order,braced})
      assert.deepEqual([a.portN(s),a.output(s,3,a.halves(s))],[portal,normal])
    }
  })
}
console.log('XR10 behaviour1042',results)
if(results.error || (process.argv.includes('--strict') && results.discrepancy))process.exitCode=1
