/* A role selects one printed lineup. Never return its arrays: the player may
   immediately change a squadron, and both sides can open the same book. */
import {escortRules,guardBudget} from './rules.js'
const navy=team=>team?'incursion':'gothic'
const navyPatrol=[['sword',4],['firestorm',4],['cobra',4]]
const sheets={
 thebes:{force:true,match:'escort',
  attack:['gothic',[['sword',2],['cobra',6]]],
  defence:['greentide',[['savage',5],['savage',5]]]},
 light:{match:'ordered',error:'To find the Light · use the printed preset',
  attack:['harvest',[['dirge',3],['jackal',2]]],
  defence:['kororvesh',[['defender62',2],'protector']]},
 raiders:{match:'groups',error:'Warp Rift 28 · use the printed fleet preset',
  attack:['greentide',[['savage',3],['ravager',3],['onslaught',2],['onslaught',2],'killkroozer']],
  defence:['gothic',[['sword',2],['sword',2],['cobra',3],'dauntless']]},
 gauntlet:{attack:['greentide',[['savage',5],['ravager',5]]],defence:['gothic',['lunar',['cobra',4]]]},
 delayed:{attack:['kororvesh',[['castellan',5],['castellan',5],['defender62',3]]],
  defence:t=>[navy(t),t?[['infidel',5],['infidel',5]]:navyPatrol]},
 sealed:{attack:t=>[navy(t),t?[['infidel',5],['idolator',4]]:[['sword',6],['firestorm',5]]],
  defence:t=>[navy(t),[t?'slaughter':'lunar',[t?'infidel':'cobra',3]]]},
 blockade:{attack:['gothic',['lunar','gothic',['sword',4]],false],
  defence:['incursion',['devastation','carnage','carnage','murder',['idolator','idolator','infidel']],true]}
}
function squadron(row){
 if(typeof row==='string')return {ships:[row]}
 const [hull,count]=row
 return {ships:typeof count==='number'?Array(count).fill(hull):row.slice()}
}
export function sheetStarter(key,team,atk,list){
 const book=sheets[key]
 if(!book||list&&!book.force)return
 const side=team===atk?book.attack:book.defence
 const [fleet,rows,cmd]=typeof side==='function'?side(team):side
 const result={team,list:fleet,cmd:!!cmd,units:rows.map(squadron)}
 if(cmd!==undefined)result.adm=cmd?{u:0,s:0}:null
 return result
}
const ordered=b=>JSON.stringify(b.units.map(u=>u.ships))
const groups=b=>b.units.map(u=>u.ships.slice().sort().join(',')).sort().join('|')
/* undefined continues ordinary list checks. null is a valid complete preset. */
export function presetVerdict(key,b,atk,{isEsc,lists,buildPts}){
 const book=sheets[key]
 if(!book?.match)return
 const expected=sheetStarter(key,b.team,atk)
 if(book.match==='escort'){
  if(b.list!==expected.list||b.cmd||b.service||b.wings?.length||!b.units.length){
   return b.team===atk?'Navy escorts · Leigh provided':'Ork escorts · no commander'
  }
  const {min,max,points}=escortRules
  if(b.units.some(({ships})=>ships.length<min||ships.length>max||
   ships.some(c=>!isEsc(c)||!lists[b.list].ships.includes(c))))return `Use ${min}–${max} escorts per squadron`
  return buildPts(b)>points?`Escort force exceeds ${points} pts`:null
 }
 const signature=book.match==='groups'?groups:ordered
 return b.cmd||b.list!==expected.list||signature(b)!==signature(expected)?book.error:null
}
export function escortBounds(policy,list){
 return (!policy.cruisers&&list?.esc)||[escortRules.min,escortRules.max]
}
/* Deterministic defence search, preserving the order of the original picker. */
export function guardStarter(team,cap,{patrol,buildPts,buildWhy,aiBuild}){
 const list=navy(team)
 if(cap!==guardBudget)return patrol(team,list)
 const B={team,list,cmd:true,adm:{u:0,s:0},units:[]}
 const capitals=team?['devastation','carnage','murder','slaughter']:['dictator','dominator','lunar','tyrant']
 const escorts=team?['iconoclast','infidel','idolator']:['cobra','sword','firestorm']
 for(const c of capitals)for(const d of capitals)for(const e of capitals){
  B.units=[capitals[0],c,d,e].map(squadron)
  for(const rank of [0,1])for(const count of [0,2,3,4])for(const hull of escorts){
   B.rank=rank;B.units.length=4
   if(count)B.units.push(squadron([hull,count]))
   if(buildPts(B)===cap&&!buildWhy(B))return B
  }
 }
 return aiBuild(cap,team)
}
