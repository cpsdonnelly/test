/* Fall of Ar'Cianr, Warp Rift 20 p.25-26: the Tau attack to land troops on a world the Tyranids are eating.
   The planet stands on the left, its near edge 150cm from the Tau edge on the right. */
export const arcianr={size:'medium',tauEdge:15,ring:2,fields:3,overrun:4,landing:10,call:4,entry:1.5,ld:7}
const lost=s=>s.dead||s.hulk||s.hp<=0
const capital=s=>!s.escort&&!s.fixed&&!s.transport
export const swarmOf=(ships,atk)=>ships.filter(s=>s.team!==atk&&!s.fixed)
export const airfields=ships=>ships.filter(s=>s.airfield&&!lost(s))
/* "For every assault point he has scored, he passes one such roll per turn." */
export const fallen=(rolls,points)=>{
 let shield=points
 return rolls.map(v=>v>=arcianr.overrun&&shield--<=0)
}
/* No Tau ship may withdraw until the Aspiration is crippled. */
export function tauHeld(ships,s,atk,crippled){
 const flag=ships.find(q=>q.aspiration)
 return s?.team===atk&&!!flag&&!lost(flag)&&!crippled(flag)
}
/* Each objective: 1 achieved, -1 out of reach, 0 still open. Force 3 counts only once it has arrived. */
export function objectives(ships,atk,points,over=false){
 const tau=ships.filter(s=>s.team===atk&&!s.fixed),swarm=swarmOf(ships,atk)
 const here=s=>!lost(s)&&!s.off&&!s.disengaged,waiting=s=>!lost(s)&&!s.disengaged&&s.off&&s.force===3
 const present=tau.some(here),foes=swarm.some(here)
 const cost=tau.some(s=>capital(s)&&lost(s))
 const big=swarm.filter(s=>capital(s)&&s.force!==3),fled=big.some(s=>!lost(s)&&s.disengaged)
 const landed=points+(over?airfields(ships).length:0)
 const troops=tau.some(s=>here(s)&&(capital(s)||s.transport))
 return {
  fleet:cost?-1:foes?present?0:-1:1,
  landing:landed>=arcianr.landing?1:troops&&!over?0:-1,
  hunt:fled?-1:big.every(lost)?1:present&&!over?0:-1,
  landed,relief:swarm.some(waiting)
 }
}
/* With the ten assault points ashore, an AI fleet turns to its other objectives. */
export const ashore=(plan,points)=>!!plan.arcianr&&(points||0)>=arcianr.landing
/* A hive ship that kept still in high orbit reaches every Tyranid in low orbit. */
export const orbitLink=(node,s)=>!!s.low&&!node.low&&node.stationary50!==false
const all=o=>[o.fleet,o.landing,o.hunt]
export const achieved=o=>all(o).filter(v=>v>0).length
/* "until the Tau player has achieved two objectives or cannot achieve any more" */
export const settled=o=>achieved(o)>=2||all(o).every(v=>v!==0)
/* Ground bases count only when the battle ended some other way than by two objectives. */
export function arcianrFinal(ships,atk,points){
 const live=objectives(ships,atk,points)
 return achieved(live)>=2?live:objectives(ships,atk,points,true)
}
export const arcianrWinner=(o,atk)=>achieved(o)>=2?atk:achieved(o)===1?null:1-atk
export const arcianrLine=o=>['Fleet '+(o.fleet>0?'whole':'not kept whole'),o.landed+'/'+arcianr.landing+' assault points','Tyranid capitals '+(o.hunt>0?'all destroyed':'not all destroyed')].join(' · ')
/* 1 is best for the Tau. */
export function arcianrProgress(ships,atk,points){
 const o=objectives(ships,atk,points),big=swarmOf(ships,atk).filter(s=>capital(s)&&s.force!==3)
 const kept=ships.filter(s=>s.team===atk&&capital(s)),hull=s=>lost(s)?0:s.hp/s.maxHp
 const fleet=o.fleet||.3*(kept.reduce((n,s)=>n+hull(s),0)/Math.max(1,kept.length))-.1
 const hunt=o.hunt||.8*(1-big.reduce((n,s)=>n+hull(s),0)/Math.max(1,big.length))
 const land=o.landing||.9*points/arcianr.landing
 return Math.max(-1,Math.min(1,(fleet+hunt+land)/2.5))
}
