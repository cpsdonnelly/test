import {diagonal674} from "./edges674.mjs"
import {entry670,procedure670} from './entry670.mjs'
import {use662,pirate663} from './parent662.mjs'
// Dispatch a battle via its parent only when that parent is explicit. Incomplete text never grants an automatic victory.
import {parent634} from './cross634.mjs'
import {records626,order651} from './records626.mjs'
import {process644} from './turn644.mjs'
import {plan638} from './auto638.mjs'
export function flow661(){
 const deck=records626(),sheets=new Map([...deck.ids.values()].map(r=>[r.sheet,r]))
 function outline(n){const r=sheets.get(n);if(!r)throw Error('sheet');const ref=parent634[n],parent=typeof ref==='number'?sheets.get(ref):null
  return {record:r,base:ref,geometry:parent?.map??r.map,atlas:deck.atlas(parent??r),rule:r.sourceRules,blocked:ref?null:r.blocked}}
 async function play(n,orders){const plan=outline(n),r=plan.record;if(plan.blocked)return {pending:plan.blocked}
  if(n===80&&orders.entryRadius>0)orders={...orders,escapeEdge:r.escapeEdge,regions:[{team:0,x:r.entryCentre[0],y:r.entryCentre[1],r:orders.entryRadius}]};if(n===11&&orders.confirmLayout&&orders.topTeam!=null)orders={...orders,regions:diagonal674(r,orders.topTeam)};if(orders.regions?.length)orders={...orders,confirmLayout:true};if(orders.frames)return process644(deck,r.id,orders.frames)
  if(orders.baseWinner&&typeof plan.base==='string')return {winner:orders.baseWinner,base:plan.base}
  const parent=n===36?pirate663(orders.roll,orders.raiders,orders.convoy):use662[n]||procedure670(n,orders);if(!orders.lists||!parent&&!orders.regions&&!orders.edges&&!orders.layout&&!plan.geometry.length)return {pending:r.text}
  const config={parent,native:!!parent,...orders,layout:entry670({...r,map:plan.geometry},orders),table:orders.table??(orders.alternate?r.alternateTable:r.table)};if(!parent&&r.illustrationOnly&&!orders.edges&&!orders.layout&&!orders.confirmLayout)return {pending:r.text}
  return plan638(r.id,config).run(orders.seed??1)}
 return {outline,play,series:name=>(name==="gork"?[154,155,156,157]:order651[name]).map(outline)}
}
