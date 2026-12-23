/* Shadow of the Comet (Book of Nemesis p.42). The attackers ride in beside a comet; the defenders patrol until they
   roll a detection. The comet's 10cm a turn is the printed rule in BFG Magazine 17 p.22. Distances in table units (10cm). */
export const cometRules={x:-1,edge:6,r:.25,drift:1,cover:1,detect:6,steer:4}
export const newComet=(fromTop)=>({x:cometRules.x,z:fromTop?-cometRules.edge:cometRules.edge,dir:fromTop?1:-1,seen:false,loud:false,moved:0,patrol:0})

export const besideComet=(c,x,z)=>Math.hypot(x-c.x,z-c.z)-cometRules.r<=cometRules.cover+1e-6

/* Opening fire, launching ordnance or taking an order gives up the comet's cover for good. */
export function madeNoise(g,atk){
 return g.ships.some(s=>s.team===atk&&!s.dead&&!s.off&&(s.order||s.weapons.some(w=>w.fired)))||
  [...g.waves||[],...g.salvos||[]].some(q=>q.team===atk)
}
export function hiddenByComet(g,atk){
 const c=g.comet
 if(!c||c.seen||c.loud||madeNoise(g,atk))return false
 return g.ships.every(s=>s.team!==atk||s.dead||s.off||besideComet(c,s.x,s.z))
}
/* One roll at the start of each defending turn: 6 on a D6, +1 with a defending ship within 10cm of an attacker. */
export function detection(g,atk,roll){
 const on=s=>!s.dead&&!s.off,near=g.ships.some(d=>d.team!==atk&&!d.fixed&&on(d)&&
  g.ships.some(a=>a.team===atk&&on(a)&&Math.hypot(a.x-d.x,a.z-d.z)<=1+1e-6))
 const v=roll()
 return {v,near,seen:v+Number(near)>=cometRules.detect}
}
export const patrolCourses=['Straight on','Turn to port','Turn to starboard']
/* Where a patrol steered by the attacker ends: full speed, with a full turn when one is chosen. */
export function patrolPoint(s,move,choice,share=1){
 const turn=choice===1?move.tm:choice===2?-move.tm:0,run=Math.max(move.min,move.max*share),first=Math.min(run,move.piv)
 const step=(x,z,yaw,d)=>[x-Math.sin(yaw)*d,z-Math.cos(yaw)*d],[x,z]=step(s.x,s.z,s.yaw,first)
 return step(x,z,s.yaw+turn,run-first)
}
export const dataOut=(ships,atk)=>ships.some(s=>s.team===atk&&s.cometData&&!s.dead&&(s.disengaged||s.escaped))
/* Leave the comet only when the turns left are just enough to reach the command centre, board it and get out. */
export function stayHidden(c,gap,speed,turnsLeft){
 return !c.seen&&!c.loud&&turnsLeft>1+Math.ceil(gap/Math.max(.5,speed*.9))
}
