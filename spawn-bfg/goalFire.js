/* Firing solutions on the ships that decide the mission. Being near a target is worth nothing by itself:
   a position counts for the damage it lets this ship do to an enemy that matters. An enemy matters when
   sinking it moves the goal, or when it can hit a ship of ours that the goal depends on.
   Where one of our ships has to get somewhere (off the table, or down to a planet), its guards also count for
   standing on the line between it and where the attacker must be after its next minimum move, so they go out to
   meet the attack and open the way instead of sitting beside their charge.
   Movement and target choice read the same worth, so ships line up on one enemy and then shoot it.
   These are AI weights, not mission rules. */
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v))
export const fireWeights={solution:.75,closing:.25,wounded:.6,moves:4,guard:.5}

export function makeGoalFire(api){
 const {stakes,mark,alive,onTable,threat,hits,shields,distance,speed,reach,nextSpot,lineGap,travels}=api,memo=new WeakMap()
 // only the mission's goal counts here: ordinary victory points are already in every AI's score
 const stake=(e,g,s)=>clamp(Math.max(e?.goal?.[g.ships.indexOf(s)]||0,mark(s)),0,1)
 /* Share of a whole win at stake in each enemy of `team`; worked out again as each ship is chosen. */
 function worths(g,team){
  const e=stakes(),key=[g.turn,g.phase,g.sel,team].join()
  let all=memo.get(g);if(!all||all.e!==e||all.stamp!==g.sel+'/'+g.turn+'/'+g.phase)memo.set(g,all={e,stamp:g.sel+'/'+g.turn+'/'+g.phase,by:new Map()})
  if(all.by.has(key))return all.by.get(key)
  const live=g.ships.filter(s=>alive(s)&&onTable(s)&&!s.hulk),out=new Map(),lines=[]
  const wards=live.filter(s=>s.team===team).map(s=>[s,stake(e,g,s)]).filter(([,v])=>v>.02)
  for(const t of live){
   if(t.team===team)continue
   let worth=stake(e,g,t)
   // an attacker is worth what it can take from us with its next volley
   for(const [s,v] of wards)if(!!s.low===!!t.low){
    const risk=v*Math.min(1,threat(t,s)/Math.max(1,s.hp+shields(s)))
    if(risk>.02&&travels(s))lines.push({ward:s,risk,at:nextSpot(t)})
    worth=Math.max(worth,risk)
   }
   if(worth>.02)out.set(t,Math.min(1,worth*(1+fireWeights.wounded*(1-t.hp/(t.maxHp||t.hp||1)))))
  }
  const found={targets:out,lines,own:new Map(wards)}
  all.by.set(key,found)
  return found
 }
 /* 1 on the attacker's line to the ship it threatens; less at either end or off to the side */
 function between(s,x,z,{ward,at:[ax,az]}){
  const dx=ax-ward.x,dz=az-ward.z,along=((x-ward.x)*dx+(z-ward.z)*dz)/Math.max(.01,dx*dx+dz*dz)
  return clamp(1-lineGap(ward.x,ward.z,ax,az,x,z)/(1.5*reach(s)),0,1)*(along>.15&&along<1?1:.3)
 }
 function value(g,s,x,z,yaw,duty=fireWeights.guard){
  if(s.fixed)return 0
  const {targets,lines,own}=worths(g,s.team);if(!targets.size)return 0
  const spot={...s,x,z,yaw},range=Math.max(0,...s.weapons.map(w=>w.fp||w.lance||w.direct?w.range||0:0));if(!range)return 0
  let best=0,guard=0
  for(const [t,worth] of targets){
   if(!!t.low!==!!s.low)continue
   const d=distance(spot,t),solution=d<=range?Math.min(1,2*hits(s,t,spot)/Math.max(1,t.hp+shields(t))):0
   const closing=clamp(1-Math.max(0,d-range)/(fireWeights.moves*Math.max(1,speed(s))),0,1)
   best=Math.max(best,worth*(fireWeights.solution*solution+fireWeights.closing*closing))
  }
  if(!own.has(s))for(const l of lines)guard=Math.max(guard,l.risk*between(s,x,z,l))
  return (best+duty*guard)*(stakes()?.half||0)
 }
 return {value,worth:(g,team,t)=>worths(g,team).targets.get(t)||0}
}
