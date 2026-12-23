import {trapRules as rule,edgeAdvance} from './rules.js'

/* Optional short-edge reserves. The decision is per force, the edge per
   squadron. A blocked group keeps its reserve flag for a later attempt. */
export async function bringReserves(g,team,api){
 const {isAI,alive,distCm,reserves,ask,aiPlace,say,sleep,play,winName}=api
 const waiting=reserves(team)
 if(!waiting.length)return
 const advance=edgeAdvance(g.turn)
 if(isAI(team)){
  const friends=g.ships.filter(s=>s.team===team&&alive(s))
  if(g.turn<rule.commitTurn&&friends.length&&!g.ships.some(e=>e.team!==team&&alive(e)&&
   friends.some(s=>distCm(e,s)<rule.threatCm)))return
 }else if(!api.individual){
  const body='bring them in now? they arrive on the short edge ahead,\n'
  const prompt=advance?body+`or up to ${advance}cm along either long edge`:
   `bring them in now? they arrive on the short edge ahead\n(wait a turn and they may come ${rule.advanceCm}cm further along the long edges)`
  if(!await ask({title:`Reinforcements: ${waiting.map(u=>u.name).join(', ')}`,
   body:prompt,yes:'BRING THEM IN',no:'NOT YET'}))return
 }
 g.reinf={turn:g.turn}
 for(const u of reserves(team).sort((a,b)=>b.pts-a.pts)){
  if(api.individual&&!isAI(team)&&!await ask({title:u.name+' · reinforcements',body:'+'+(u.pts/4)+' VP on entry',yes:'ENTER',no:'WAIT'}))continue
  g.reinf.edge=null
  if(advance&&!isAI(team)){
   const limit=Math.min(rule.promptLimitCm,advance)
   const choice=await ask({title:u.name+' · entry',
    body:`Short edge ahead or up to ${limit}cm along a long edge. Blocked units wait a turn.`,
    yes:'AHEAD',no:'NORTH',alt:'SOUTH'})
   g.reinf.edge=choice==='alt'?2:choice?0:1
  }
  if(!isAI(team)&&api.edgeReserve23?!await api.edgeReserve23(u):aiPlace([u],team)===false){
   say(u.name+' · edge blocked','Still in reserve');await sleep(.6);continue
  }
  u.reserve=false;if(api.individual)say(u.name,'Attacker +'+(u.pts/4)+' VP');await sleep(.5)
 }
 g.reinf=null
 const left=reserves(team).length
 say(`${winName(team)} reinforcements`,left?left+' still in reserve':'the trap is sprung')
 play('warp',.6,1);await sleep(.8)
}

// Warp Rift 38 pp29–31. Declare support before the convoy sets up.
export async function commerceSetup(g,atk,{isAI,ask}){
 const escorts=g.units.filter(u=>u.team!==atk&&u.missionRole!=='commerceDecoy'&&!u.ships.some(s=>s.freight683))
 for(const u of g.units){
  if(u.team!==atk){
   if(!escorts.includes(u))continue
   if(isAI(u.team)?escorts.length<4||u!==escorts.at(-1):!await ask({title:u.name,body:'Convoy or rearguard?',yes:'TURN 2',no:'CONVOY'}))continue
  }
  u.reserve=true;for(const s of u.ships)s.off=true
 }
}
export function tradeEdges(turn,attack){
 if(!attack)return [{x0:-9,x1:-8.4,z0:-6,z1:6,yaw:-Math.PI/2}]
 const x0=Math.max(-9,9-3*turn),edges=[{x0,x1:9,z0:-6,z1:-5.4,yaw:Math.PI},{x0,x1:9,z0:5.4,z1:6,yaw:0}]
 if(turn===1)edges.push({x0:8.4,x1:9,z0:-6,z1:6,yaw:Math.PI/2})
 return edges
}
export async function commerceWave(g,atk,{isAI,ask,place,alive}){
 if(g.tradeWave===g.turn)return
 g.tradeWave=g.turn
 for(const team of [atk,1-atk]){
  const attack=team===atk
  if(!attack&&g.turn<2)continue
  const units=g.units.filter(u=>u.reserve&&u.team===team)
  for(const [i,u] of units.entries()){
   const edges=tradeEdges(g.turn,attack)
   if(attack&&!isAI(team)){
    const must=g.turn===1&&i===units.length-1&&!g.ships.some(q=>q.team===atk&&alive(q))
    if(!must&&!await ask({title:u.name,body:'Turn '+g.turn+' · up to '+Math.min(180,g.turn*30)+' cm',yes:'ENTER',no:'WAIT'}))continue
   }
   if(attack&&isAI(team)&&g.turn===1&&i>=Math.ceil(units.length/2))continue
   await place(u,edges,attack)
   if(u.placed)u.reserve=false
  }
 }
}

// Warp Rift 38: count whole military units, including the rearguard in the budget.
export function leaderRoom(units,u){
 const military=q=>q.team===u.team&&q.missionRole!=='commerceDecoy'&&!q.ships.some(s=>s.freight683)
 if(!military(u))return false
 let total=0,front=u.pts
 for(const q of units)if(military(q)){
  total+=q.pts
  if(q!==u&&q.placed&&q.ships.some(s=>s.x> -6))front+=q.pts
 }
 return front*3<=total
}
export function convoyRanks(spots,zone,p,b,gap){
 const across=Math.max(1,Math.floor((zone.z1-zone.z0-2*b)/gap)+1)
 if(spots.length<=across)return
 const depth=Math.ceil(spots.length/across),half=(depth-1)*gap/2
 const x=Math.max(zone.x0+b+half,Math.min(p[0],zone.x1-b-half))
 spots.forEach((s,i)=>{s.x=x+half-Math.floor(i/across)*gap;s.z=(i%across-(across-1)/2)*gap})
}

// Pack a blocked squadron into neighbouring places, not on top of an escort.
export function convoySpace(u,zone,p,occupied,blocked){
 const b=Math.max(...u.ships.map(s=>s.base)),step=2*b+.012
 const slots=[]
 for(let x=zone.x0+b+.001;x<=zone.x1-b;x+=step)for(let z=zone.z0+b+.001;z<=zone.z1-b;z+=step){
  if(blocked(x,z,b)||occupied.some(q=>!q.off&&q.unit!==u&&Math.hypot(q.x-x,q.z-z)<b+q.base+.01))continue
  slots.push({x,z})
 }
 slots.sort((a,c)=>Math.hypot(a.x-p[0],a.z-p[1])-Math.hypot(c.x-p[0],c.z-p[1]))
 for(const first of slots){
  const cluster=[first]
  while(cluster.length<u.ships.length){
   const next=slots.find(v=>!cluster.includes(v)&&cluster.some(q=>Math.hypot(v.x-q.x,v.z-q.z)<=step+.001))
   if(!next)break
   cluster.push(next)
  }
  if(cluster.length===u.ships.length)return cluster.map((v,i)=>({...v,s:u.ships[i]}))
 }
 return null
}

// Recovery only. Keep cargo and Q-ships on table; try forward and main boxes before using reserves.
export function regroupConvoy(g,team,boxes,blocked){
 const fleet=g.units.filter(u=>u.team===team&&!u.reserve)
 const military=fleet.filter(u=>u.missionRole!=='commerceDecoy'&&!u.ships.some(s=>s.freight683))
 const weight=u=>u.ships.length*Math.max(...u.ships.map(s=>s.base))**2
 const cargo=fleet.filter(u=>!military.includes(u)).sort((a,b)=>weight(b)-weight(a))
 const budget=g.units.filter(u=>u.team===team&&u.missionRole!=='commerceDecoy'&&!u.ships.some(s=>s.freight683)).reduce((n,u)=>n+u.pts,0)
 const occupied=g.ships.filter(s=>s.team!==team&&!s.off),orders=[],rear=[]
 let front=0
 for(const u of [...cargo,...military.sort((a,b)=>weight(b)-weight(a))]){
  const leader=military.includes(u)&&(front+u.pts)*3<=budget
  let fit=null
  for(const box of leader?[boxes[1],boxes[0]]:[boxes[0]]){
   const slots=convoySpace(u,box,[box.x0,box.z0],occupied,blocked)
   if(!slots)continue
   if(box===boxes[1])front+=u.pts
   for(const p of slots)occupied.push({x:p.x,z:p.z,base:p.s.base,unit:u})
   fit={spots:slots,yaw:box.yaw,div:box.div,ok:true};break
  }
  if(fit)orders.push([u,fit]);else if(military.includes(u))rear.push(u);else return null
 }
 return {orders,rear}
}
