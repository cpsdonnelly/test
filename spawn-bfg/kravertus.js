/* Incident at Kravertus II (Book of Nemesis, printed p.47). One Chaos grand cruiser strikes at an Imperial
   one near its base, then runs for the far edge. */
export const kravertus={
 planet:{x:-3,z:-3},
 arbitrum:{x:-3,z:3},   /* 60 cm from the planet and 120 cm from the escape edge */
 near:2,                /* Chaos picks a point within 20 cm of the Arbitrum */
 scatter:4,             /* and it drifts 4D6 cm */
 wings:2,               /* the station launches two squadrons at most, Furies only */
 flagship:'Event Horizon',guard:'Arbitrum',station:'LCV-67',
 aiPoint:{x:-4.9,z:3} /* abeam of her, so the printed heading leads past the planet to the escape edge */
}
const gap=(a,x,z)=>Math.hypot(a.x-x,a.z-z)
export const kravertusPoint=(x,z)=>gap(kravertus.arbitrum,x,z)<=kravertus.near
/* Roll the direction and distance again while the point leaves the table. */
export function strayPoint(p,d6,random,fits){
 for(let i=0;i<200;i++){
  let cm=0
  for(let k=0;k<kravertus.scatter;k++)cm+=d6()
  const a=random()*Math.PI*2,q={x:p.x+Math.cos(a)*cm/10,z:p.z+Math.sin(a)*cm/10,cm}
  if(fits(q))return q
 }
 return {...p,cm:0}
}
export const towards=(a,b)=>Math.atan2(a.x-b.x,a.z-b.z)
/* Imperials are only safe in low orbit, Chaos only over the marked edge. Any other way off the table is a loss. */
export const fled=(s,atk,HW)=>!s.dead&&!!s.off&&!s.arrive&&(s.team===atk?s.x>=HW:!!s.lowOrbit)
export const lost=(s,atk,HW)=>!!s.dead||!!s.off&&!s.arrive&&!fled(s,atk,HW)
/* Printed points: 0 or less Imperial major, 1 Imperial minor, 2 draw, 3 Chaos minor, 4 or more Chaos major. */
export function kravertusScore(ships,atk,HW,crippled){
 const named=n=>ships.find(s=>s.name===n),rows=[],put=(n,text)=>rows.push([n,text])
 const eh=named(kravertus.flagship)
 for(const n of [kravertus.guard,kravertus.station]){
  const s=named(n)
  if(!s)continue
  if(lost(s,atk,HW))put(3,n+' destroyed')
  else if(crippled(s))put(1,n+' crippled')
 }
 for(const group of ['Thames','Rhein']){
  const all=ships.filter(s=>s.patrolGroup===group)
  if(all.length&&all.every(s=>lost(s,atk,HW)))put(1,group+' destroyed')
 }
 if(eh&&fled(eh,atk,HW))put(3,'Event Horizon escapes')
 if(eh&&lost(eh,atk,HW))put(-3,'Event Horizon destroyed')
 else if(eh&&crippled(eh))put(-1,'Event Horizon crippled')
 return {points:rows.reduce((a,r)=>a+r[0],0),rows}
}
export const kravertusWinner=(points,atk)=>points===2?null:points>2?atk:1-atk
export const kravertusGrade=n=>n<=0?'Imperial major victory':n===1?'Imperial minor victory':n===2?'Draw':n===3?'Chaos minor victory':'Chaos major victory'
