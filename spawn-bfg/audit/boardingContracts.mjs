import assert from 'node:assert/strict'
import {setupByCode as plans,earlyPenalty} from '../sheetSetup.js'
import {slotFlights,supplyThreshold} from '../rules.js'
import {assignSearch,prizeReport,searchTarget,cargoLabel,canTakePrize,reservePrize} from '../boardingPolicy.js'
import {mayWithdraw,heldDefender} from '../withdrawal.js'
const alive=s=>!s.dead
const helpers={eligible:()=>true,alive,grounded:()=>false,grips:()=>[],cargo:()=>false,ambushed:()=>false,isAI:()=>true}
const goods=plans[40016],supply=plans[70101],slot=plans[90061]
for(const atk of [0,1]){
 const def=1-atk,ship=()=>({team:atk,cls:'castellan',weapons:[]}),a=ship(),b=ship()
 const target=()=>({team:def,freight683:true}),x=target(),y=target()
 const search=()=>assignSearch(goods,[a,b,x,y],atk,atk,{...helpers,canBoard:m=>m===a?[x,y]:[x]})
 for(const secret of [x,y]){
  secret.goods705=true
  const match=search()
  assert.equal(match.get(a),y);assert.equal(match.get(b),x)
  assert.equal(searchTarget(goods,a,secret,atk),true)
  if(!atk)assert.equal(cargoLabel(goods,{ships:[x,y]},atk,2),'EXIT · 0 searched')
  delete secret.goods705
 }
 x.checked705=true;assert.equal(search().size,1);a.weapons.push({fired:true});assert.equal(search().size,0)
 const t={team:def,cargo724:true};assert.equal(searchTarget(supply,b,t,atk),true)
 b.med724=true;assert.equal(searchTarget(supply,b,t,atk),false)
 for(let mask=0;mask<16;mask++){
  const defenders=[0,1,2,3].map(i=>({team:def,escort:i>1,won714:!!(mask&(1<<i))}))
  const report=prizeReport([a,...defenders],atk,alive)
  assert.equal(report.win,(mask&3)===3&&mask>3);assert.equal(report.lost,false)
  defenders[0].dead=true
  assert.equal(prizeReport([a,...defenders],atk,alive).lost,!(mask&1))
 }
 const guards=[1,2,3,4].map(x=>({team:def,x})),list=[a,...guards]
 const api={alive,mindOf:()=> 'sharp',distCm:(a,b)=>b.x}
 assert.deepEqual(guards.map(t=>reservePrize(list,atk,a,t,api)),[true,true,true,false])
 assert.equal(heldDefender(plans[80002],def,atk,10),true)
 assert.equal(heldDefender(plans[80002],def,atk,11),false)
 assert.equal(mayWithdraw(slot,{team:def},atk,1,helpers),false)
 assert.equal(mayWithdraw(plans[30016],x,atk,1,helpers),false)
 assert.equal(mayWithdraw(plans[30026],{team:atk,prize959:true},atk,1,helpers),true)
 assert.equal(mayWithdraw({},a,atk,1,helpers),true)
}
assert.equal(slotFlights(slot.prizeCrew),7);assert.equal(slotFlights(plans[40005].prizeCrew),5)
assert.equal(canTakePrize(slot,{unit:{ships:[1,2]}},()=>true),false)
assert.equal(canTakePrize(plans[60211],{unit:{ships:[1,2]}},()=>true),true)
assert.equal(supplyThreshold({sheva724:true}),3);assert.equal(supplyThreshold({}),4)
assert.equal(earlyPenalty(supply,3,true),2);assert.equal(earlyPenalty(supply,4,true),0)
assert.equal(earlyPenalty({},1,true),0)
console.log('Both seats: boarding totals, hidden cargo, forced matching, prizes, exits, penalties and flight groups')
