/* The Hammer Needs an Anvil (Warp Rift 34, PDF p.45). Crowe must board the ship Premar Lart hides on. */
export const hammer={
 hunter:'Damnation’s Fear',
 pod:1.5,      /* the escape pod flies 15 cm a turn */
 touch:.12,
 exit:-1       /* Lart escapes over the edge Crowe came from */
}
export const hides=ships=>ships.filter(s=>s.lartFleet)
export const lartShip=ships=>ships.find(s=>s.lart)
const hunterOf=ships=>ships.find(s=>s.huntsLart)
const over=(s,HW)=>s.off&&!s.dead&&s.x*hammer.exit>=HW
/* captured, escaped, hunter lost, or Lart gone for good: his ship shot apart under him, or left by a wrong edge. */
export function lartFate(g,HW){
 const s=lartShip(g.ships),h=hunterOf(g.ships)
 if(g.lartTaken)return 'taken'
 if(g.podAway||s&&over(s,HW))return 'escaped'
 if(h&&(h.dead||h.off))return 'free'
 if(!g.pod&&s&&(s.dead||s.off))return 'gone'
 return ''
}
export const lartWinner=(fate,atk)=>fate==='taken'?atk:fate==='gone'?null:1-atk
export const lartLine=fate=>({taken:'Premar Lart captured',escaped:'Premar Lart escapes',free:'The Damnation’s Fear is out of the battle',gone:'Premar Lart is lost, neither taken nor free · draw'})[fate]??'Premar Lart still hiding'
/* Crowe's computer knows only which ships it has searched and what a raid has shown it. */
export function lartSuspects(ships,alive){
 const all=hides(ships).filter(s=>alive(s)&&!s.off),shown=all.filter(s=>s.lartShown)
 return shown.length?shown:all.filter(s=>!s.searched)
}
export const sparesLart=(m,t,atk)=>m.team===atk&&!!t.lartFleet&&!t.searched&&(t.escort||t.hp<=2)
export function podStep(pod,to){
 const dx=to.x-pod.x,dz=to.z-pod.z,d=Math.hypot(dx,dz),go=Math.min(1,hammer.pod/(d||1))
 return {x:pod.x+dx*go,z:pod.z+dz*go}
}
export const podHeld=(pod,craft)=>craft.some(w=>Math.hypot(w.x-pod.x,w.z-pod.z)<=.3)
