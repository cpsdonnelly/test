// Wolf Hunt, Warp Rift 13: sisters, signal, capture, exit and convoy.
import assert from 'node:assert/strict'
import {convoyCost,convoyLegal,convoySquadrons,catchable,huntWinner,sisterShips,sparesSuspect,suspects,wolfConvoys} from '../wolfHunt.js'
import {limitIssue,pairSeat,sideLimits} from '../fleetLimits.js'
for(const [name,mix] of wolfConvoys){
 assert.equal(convoyCost(mix),500,name);assert(convoyLegal(mix),name)
 const ships=convoySquadrons(mix).flat();for(const [k,n] of Object.entries(mix))assert.equal(ships.filter(c=>c===k).length,n)
}
assert(!convoyLegal({bulk500:3,clip500:2}))
const ship=(cls,x={})=>({cls,...x}),flag=ship('lunar'),twin=ship('lunar'),other=ship('gothic')
assert.deepEqual(sisterShips([other,flag,twin],flag),[flag,twin]);assert.equal(sisterShips([other,flag],flag),null);assert.equal(sisterShips([flag],undefined),null)
const t={sister:true,turncoat:true},s={sister:true}
assert.deepEqual(suspects([s,t,other],2),[s,t]);assert.deepEqual(suspects([s,t,other],3),[t])
assert(!catchable(t,2)&&catchable(t,3)&&!catchable(s,8))
assert(sparesSuspect(s,2,true)&&!sparesSuspect(s,2,false)&&!sparesSuspect(s,3,true)&&sparesSuspect(t,3,true))
assert.equal(huntWinner([s,t],1,true),undefined);assert.equal(huntWinner([s,t],1,false),0)
assert.equal(huntWinner([s,{...t,seized:true}],1,true),1);assert.equal(huntWinner([{...t,dead:true}],1,true),0)
assert.equal(huntWinner([{...t,escaped:true,off:true}],1,true),0);assert.equal(huntWinner([{...t,disengaged:true}],1,true),null)
const kindOf=c=>({lunar:'cr',gothic:'cr',sword:'esc'})[c],api={kindOf,facOf:()=>'imperial',price:(b,u,c)=>c==='gothic'?190:180,total:()=>700}
const rule=sideLimits('fan70121',false),b=(ships,adm)=>({list:'gothic',cmd:true,adm,units:ships.map(c=>({ships:[c]}))})
assert.equal(limitIssue(rule,b(['lunar','lunar','sword'],{u:1,s:0}),api),'')
assert.match(limitIssue(rule,b(['lunar','sword'],{u:0,s:0}),api),/one class/);assert.match(limitIssue(rule,b(['lunar','lunar','sword'],{u:2,s:0}),api),/one class/)
assert.match(limitIssue(rule,b(['lunar','lunar','gothic'],{u:0,s:0}),api),/185/)
assert.deepEqual(pairSeat([{ships:['sword']},{ships:['gothic']},{ships:['lunar']},{ships:['lunar']}],kindOf),{u:2,s:0})
console.log('wolf hunt holds')
