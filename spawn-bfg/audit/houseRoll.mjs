import {dispatch465} from '../orders465.js'
import {issueOrders,missionPoints} from '../warConsole.js'
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const {SCENS,fan678}=await loadGame(['SCENS','fan678']);let count=0,extras=0;const names=new Set()
for(const id of [null,'ork'])for(let i=1;i<=6;i++)for(let j=1;j<=6;j++)for(let k=1;k<=6;k++)for(let b=1;b<=6;b++){
 const r={contest:{atk:0,id,other:1},war91:{player:1}},dice=[i,j,k,...(!id&&i>2?(j>=4?[b]:k===6?[b,...(b<=3?[b]:[])]:[]):[])];if((id||i<=2)&&j!==1&&k===2)dice.push(b,...(b<=3?[b]:[]));assert(issueOrders(r,null,{d6:()=>dice.shift(),expanded:true}));const q=r.order
 assert(SCENS[q.key]||fan678[q.key]);assert.equal(q.extra,q.raid?j===1:j>=4);assert.equal(q.raid,i<3||!!id);assert.equal(q.major,i>=3&&!!id);assert.equal(dice.length,0)
 if(q.key.startsWith("fan"))assert(missionPoints(q).length,q.key);if(q.extra){names.add(q.key);extras++}else if(q.variant){names.add(q.key)}else{const t=[i,k];assert.equal(q.key,dispatch465(1,1,id,null,()=>t.shift()).key)}count++
}
assert.equal(extras,720);assert.equal(names.size,44);console.log(count,extras,[...names])
for(const kind of ['raid','battle'])for(let pool=1;pool<=6;pool++){
 const run=(prefs)=>{const seq=[pool,1,1];return dispatch465(22,1,null,kind,()=>seq.shift(),true,prefs)}
 assert.equal(run({}).extra,kind==='raid'?pool===1:pool>=4)
 assert.equal(run({extras:false}).extra,false)
}
