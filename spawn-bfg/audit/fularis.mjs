// Siege of Fularis, Warp Rift 5 p.32-34: range table, patrols, who wins.
import assert from 'assert/strict'
import {broken,exterminatus,patrolEdge,patrolIssue,patrolNeed,patrolPick,siegeWinner} from '../fularis.js'
for(const [cm,need] of [[0,0],[1,2],[15,2],[16,3],[30,3],[31,4],[45,4],[46,5],[60,5],[61,6],[75,6],[76,null]])assert.equal(exterminatus(cm),need,cm+' cm')
assert.deepEqual([15,20,25,30,35].map(patrolNeed),[5,5,4,3,3])
assert.deepEqual([1,2,3,4,5,6].map(patrolEdge),[0,0,1,1,3,3])
const pts=[365,260,210,180,180,150,150],out=patrolPick(pts).reduce((n,i)=>n+pts[i],0),all=pts.reduce((a,b)=>a+b)
assert.equal(patrolIssue(all,out),'')
assert(patrolIssue(1500,400)&&patrolIssue(1500,800)&&!patrolIssue(1500,600))
const crippled=s=>s.hp<=s.maxHp/2,b=(hp=16)=>({team:0,fularis:true,hp,maxHp:16}),foe={team:1,hp:8,maxHp:8}
const win=(ships,present=()=>true,extra={})=>siegeWinner({ships,...extra},0,{crippled,present})
assert.equal(win([b(),b(),foe]),undefined)
assert.equal(win([b(),b(8),foe]),1,'a crippled Blackstone loses it')
assert.equal(win([b(),b(),foe],()=>true,{fularisDead:true}),0)
assert.equal(win([b(),b(),foe],t=>t===0),0);assert.equal(win([b(),b(),foe],t=>t===1),1)
assert(!broken([foe],crippled))
console.log('fularis holds')
