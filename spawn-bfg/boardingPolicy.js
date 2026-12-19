/* No ship mutations here. An unsearched hold is public information; whether it
   holds the goods is not. Board selection and movement share the same targets. */
import {boardingGoal as goal,searchHull} from './rules.js'
export const searchesHolds=(plan,s)=>plan.board==='goods'&&s.cls===searchHull
export const uncheckedHold=t=>t.freight683&&!t.checked705
export const supplyRun=(plan,s,atk)=>plan.board==='supplies'&&s.team===atk
export const pursuing=(plan,s,atk)=>plan.board==='prizes'&&s.team===atk
export const prizeTarget=(plan,s,t,atk,alive)=>pursuing(plan,s,atk)&&t.team===1-atk&&alive(t)&&!t.won714
export const searchTarget=(plan,s,t,atk)=>t.cargo724?s.team===atk&&!s.med724:searchesHolds(plan,s)&&uncheckedHold(t)
export const protectCargo=(plan,s,t,atk)=>!!t.cargo724||plan.board==='goods'&&s.team===atk&&uncheckedHold(t)
export const hostageCargo=(plan,g,t)=>plan.fleet==='hostages'&&g.host703&&t?.freight683
export const canTakePrize=(plan,t,crippled)=>!t.escort&&!t.fixed&&(!plan.prizeCrew||crippled(t)&&t.unit.ships.length===1)
export const assaultCapture=plan=>plan.landingCraft||plan.prizeCrew
export const outstanding=(wins,caps)=>Math.max(goal.capitals-caps,goal.wins-wins)
const capitals=list=>list.filter(t=>!t.escort).length
export function prizeReport(ships,atk,alive){
 const all=ships.filter(t=>t.team===1-atk),won=all.filter(t=>t.won714),left=all.filter(t=>t.won714||alive(t))
 const caps=capitals(won)
 return {win:outstanding(won.length,caps)<=0,
  lost:outstanding(left.length,capitals(left))>0||!ships.some(t=>t.team===atk&&alive(t)),
  text:`Empire boardings ${won.length}/${goal.wins} · capitals ${caps}/${goal.capitals}`}
}
/* Keep enough nearby capital ships alive for Sharp to win by boarding. */
export function reservePrize(ships,atk,s,t,{alive,mindOf,distCm}){
 if(s.team!==atk||t.team!==1-atk||t.escort||t.won714||mindOf(s.team)!=='sharp')return false
 const won=ships.filter(q=>q.team===1-atk&&q.won714),need=outstanding(won.length,capitals(won))
 if(need<=0)return false
 const friends=ships.filter(q=>q.team===s.team&&!q.escort&&alive(q))
 const distance=q=>Math.min(200,...friends.map(f=>distCm(f,q)))
 const choices=ships.filter(q=>!q.escort&&q.team===1-atk&&alive(q)&&!q.won714).sort((a,b)=>distance(a)-distance(b))
 return choices.slice(0,need).includes(t)
}
/* Augment the matching rather than sending two escorts to the only ship the
   second can reach. A previously declared boarding still takes priority. */
export function assignSearch(plan,ships,team,atk,{eligible,alive,grounded,canBoard}){
 const assigned=new Map(),seen=new Set()
 function take(m){
  for(const t of canBoard(m)){
   if(!searchTarget(plan,m,t,atk)||seen.has(t)||ships.some(q=>q.board===t))continue
   seen.add(t)
   const old=assigned.get(t)
   if(!old||take(old)){assigned.set(t,m);return true}
  }
  return false
 }
 if(team===atk)for(const m of ships){
  if(m.team===team&&searchesHolds(plan,m)&&eligible(m.unit)&&alive(m)&&!grounded(m)&&!m.weapons.some(w=>w.fired)){seen.clear();take(m)}
 }
 return new Map([...assigned].map(([t,m])=>[m,t]))
}
export function cargoLabel(plan,g,atk,count){
 if(plan.board==='goods')return 'EXIT · '+(atk===1?g.ships.find(q=>q.goods705)?.name:g.ships.filter(q=>q.checked705).length+' searched')
 const protect=plan.fleet==='hostages'&&g.host703&&!atk?'PROTECT · ':''
 const escaped=g.ships.filter(s=>s.freight683&&s.escaped&&!s.dead).length
 return `${protect}EXIT · ${escaped}/${plan.exitCount??g.manifest690?.length??count}`
}
