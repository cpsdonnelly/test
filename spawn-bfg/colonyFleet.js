// Warp Rift 15, pp.7, 10–12 and 31. The ship class owns the fit; neither
// the squadron label nor which captain drew this side can change a ship.
import {colonyHulls,colonyGroups,colonySlot,withdrawalLimit as colonyEscape} from './rules.js'
export const wingOptions=colonyGroups.map(option=>{
 const price=option.rows.reduce((n,row)=>n+row.count*colonyHulls[row.cls].pts,0)
 return {...option,price,label:option.name+' · '+price}
})
export function colonyRoster(team,index=0){
 const option=wingOptions[index]??wingOptions[0]
 return {team,list:'gothic',forceName:'DIASPOREX',cmd:false,units:option.rows.map(({count,cls})=>({ships:Array.from({length:count},()=>cls),up:[]}))}
}
// Keep the entire formation inside the central 10cm, even after selecting
// the other squadron first. Reserve spots locally, never change live hulls.
export function centreFormation(ships,u,aim,spots){
 const taken=[...ships.filter(q=>q.team===u.team&&!q.off&&q.unit!==u)]
 const slots=[]
 for(const x of [-colonySlot,0,colonySlot])for(const z of [-colonySlot,0,colonySlot])slots.push({x,z})
 slots.sort((a,b)=>Math.hypot(a.x-aim[0],a.z-aim[1])-Math.hypot(b.x-aim[0],b.z-aim[1]))
 const placed=[]
 for(const v of spots){
  const at=slots.findIndex(p=>taken.every(q=>Math.hypot(p.x-q.x,p.z-q.z)>=q.base+v.s.base))
  if(at<0)return null
  const p=slots.splice(at,1)[0]
  placed.push({...v,...p});taken.push({...p,base:v.s.base})
 }
 return placed
}
export function heldIntact(ships,team,turn,alive,onTable,hurt){
 if(turn<=colonyEscape)return
 return ships.some(s=>s.team===team&&alive(s)&&onTable(s)&&!hurt(s))
}
export function scoutSignal(ships,team,alive){
 return ships.some(s=>s.team===team&&s.contactRelay&&alive(s)&&!s.off)?1:0
}
