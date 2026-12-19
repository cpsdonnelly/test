/* Live placement, editor completion and resume all use the supplied table.
   A ship already underway only needs its stem inside, not its full base. */
import {placementSlack,tombEdge} from './rules.js'
export function insideBoard({hw,hd,low},orbit,x,z,r){
 return Number.isFinite(x+z+r)&&r>0&&Math.abs(z)<=hd-r+placementSlack&&
  x>=(orbit?low.x0:-hw)+r-placementSlack&&x<=(orbit?low.x1:hw)-r+placementSlack
}
export function placementIssue(g,s,board){
 if(!Number.isFinite(s.x+s.z+s.base)||!(s.base>0))return {title:'Invalid position',body:'Choose a point inside the board'}
 if(!insideBoard(board,s.low,s.x,s.z,s.base))return {title:'Off table',body:'Keep the base inside the board'}
 const {alive,onTable,distCm,cm}=board
 const other=g.ships.find(q=>q!==s&&alive(q)&&onTable(q)&&!!q.low===!!s.low&&
  !(q.team===s.team&&(q.tombComplex&&s.cls==='pylon'||s.tombComplex&&q.cls==='pylon'))&&distCm(s,q)*cm<q.base+s.base)
 if(other)return {title:'Overlaps '+other.name,body:'Bases may not overlap · PLACE it again'}
}
export function positionIssue(g,board,resume=false){
 const {classes,lists,alive,hw,hd,low}=board
 for(const s of g.ships){
  if(!alive(s)||s.unit.reserve)continue
  const list=s.unit.editorList827
  if(!classes[s.cls]||!Number.isFinite(s.yaw)||!Number.isInteger(s.hp)||s.hp<1||s.hp>s.maxHp)return {title:s.name,body:'Invalid hull, heading or hits'}
  if(!Number.isFinite(s.x+s.z+s.base+s.maxHp)||!(s.base>0))return {title:s.name,body:'Invalid base, position or hull limit'}
  if(list&&(!Number.isInteger(s.maxHp)||s.maxHp<1||!Number.isFinite(s.speed+s.ld+s.turrets+s.shields)||s.speed<0||s.shields<0||s.turrets<0||s.ld<0||s.ld>18))return {title:s.name,body:'Invalid hull statistics · replace this ship'}
  if(list&&!lists[list]?.ships.includes(s.cls))return {title:s.name,body:'Hull no longer available in its source list'}
  if(s.lockWith||s.berth306)continue
  if(resume&&(s.moved||!g.custom823)){
   if(Math.abs(s.z)>hd+placementSlack||s.x<(s.low?low.x0:-hw)-placementSlack||s.x>(s.low?low.x1:hw)+placementSlack)return {outside:true}
   continue
  }
  if(!s.low&&(!Number.isFinite(s.x+s.z+s.hp)||s.hp<=0||s.hp>s.maxHp||Math.abs(s.x)>hw||Math.abs(s.z)>hd))return {title:s.name,body:'Check hull and position'}
  if(!s.fixed||list){const issue=placementIssue(g,s,board);if(issue)return {...issue,select:s}}
 }
}
/* Graph checks already cover patrols and split orders. Only visible markers and
   complete hull placement are extra requirements for persistent positions. */
export function resumeIssue(g,board){
 for(const w of g.waves)if(!Array.isArray(w.sq)||!w.sq.length||!Array.isArray(w.parts)||w.parts.length!==w.sq.length||w.parts.some(p=>!p?.at))return 'Check flight markers'
 for(const t of g.ships)if(t.tombComplex&&(Math.abs(t.z)+t.span1160/2>board.hd+tombEdge.spanSlack||Math.abs(t.x+t.base+tombEdge.gap-board.low.x1)>tombEdge.gapSlack))return 'Tomb outside surface edge'
 return positionIssue(g,board,true)?'Check hulls and positions':''
}
