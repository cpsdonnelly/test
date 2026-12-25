// Imperial Counter-Strike, Warp Rift 28 p.24: the fight for a cargo ship, who owns it, and the printed set-up.
import assert from 'assert/strict'
import {sheets678} from '../fan678.js'
import {cargoOwner,cargoScore,holdFight,orbitZones,threeOf} from '../counterStrike.js'
const crit=d=>({1:[5,5],2:[5,4],3:[6,3],4:[6,2]})[Math.min(4,Math.abs(d))][d>0?1:0]
/* The page's example: three boats roll 2, the ship rolls 6, so 5 against 6 leaves two crews to fight on. */
assert.deepEqual(holdFight(3,2,6,1,crit),{boats:2,result:'fighting',diff:-1})
assert.equal(holdFight(3,2,5,6,crit).result,'drawn')
assert.equal(holdFight(3,2,4,4,crit).result,'captured')
assert.equal(holdFight(3,2,4,5,crit).result,'destroyed')
assert.equal(holdFight(3,2,6,5,crit).result,'destroyed')
assert.deepEqual(holdFight(1,1,6,1,crit),{boats:0,result:'repelled',diff:-4})
assert.deepEqual([[3,3],[1,2,3],[2,2,2],[6],[1,5]].map(threeOf),[[0],[0,1],null,null,null])
assert.deepEqual(orbitZones(2,1).map(z=>[z.z0,z.z1]),[[3.65,4.35]]);assert.equal(orbitZones(2).length,2)
const s=o=>({gasHold:true,team:1,...o}),all=[s({}),s({team:0}),s({off:true,escaped:true}),s({off:true}),s({dead:true}),s({team:0,off:true})]
assert.deepEqual(all.map(q=>cargoOwner(q,0)),[1,0,1,0,null,0])
assert.deepEqual([0,1].map(t=>cargoScore(all,t,0)),[150,100])
assert.equal(sheets678.find(r=>r.code==='40021').goal?.report,'counter')
console.log('counter-strike holds')
