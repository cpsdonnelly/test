// The Engagement at Norduun, Warp Rift 44 p.15-17: tracking penalties, zones, the printed result table.
import assert from 'assert/strict'
import {convoyLeft,convoyStrays,norduunProgress,norduunResult,norduunVerdict,norduunZones,trackPenalty} from '../norduun.js'
import {printedRosters} from '../printedRosters.js'
assert.deepEqual([10,15,16,30,31,45,46,60].map(trackPenalty),[0,0,1,1,2,2,3,3])
assert.deepEqual([[100,false],[100,true],[300,false],[300,true]].map(([p,g])=>norduunVerdict(p,g).text),
 ['Major Chaos Victory','Marginal Chaos Victory','Marginal Imperial Victory','Major Imperial Victory'])
const cm=z=>[(z.x1-z.x0)*10,(z.z1-z.z0)*10].map(Math.round)
assert.deepEqual(['imperial','A','B','convoy'].map(k=>cm(norduunZones[k])),[[60,45],[30,45],[60,15],[30,15]])
const g={grandCruiser:true,hp:10,maxHp:10},t=()=>({norduunCargo:true})
assert.equal(norduunResult([{...g,disengaged:true}],300).text,'Major Imperial Victory','a disengaged Grand Cruiser has survived')
assert.equal(convoyLeft([t(),{...t(),dead:true}],s=>!s.dead),1)
assert(norduunProgress([g,{...t(),dead:true}])>norduunProgress([g,t()])&&norduunProgress([{...g,hp:4}])<norduunProgress([g]))
const c={...t(),x:0}
assert.deepEqual([[1,false,1],[-1,false,1],[-1,false,-1],[9.1,true,1],[3,true,1]].map(([x,off,bow])=>convoyStrays(c,x,off,9,bow)),[false,true,false,false,true])
const r=printedRosters.norduun,n=side=>side.rows.flatMap(v=>v[3]).length
assert.deepEqual([n(r.atk),n(r.def)],[5,23])
console.log('norduun holds')
