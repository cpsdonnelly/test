/* Imperial Counter-Strike, Warp Rift 28 p.24. Numbers and sums only. */
export const counterStrike={cargo:4,worth:50,orbitGap:2,imperial:{cruisers:4,escorts:10},renegade:{cruisers:2,escorts:6}}
/* "60cm from one short table edge", drawn here as the left one, which is also the Imperial entry edge. */
export const renegadeLine={x0:-3.25,x1:-2.75,z0:-6,z1:6,yaw:Math.PI/2,div:0}
/* "20cm from the large planet's edge closest to a long table edge": either long side, and all of them on the same one. */
export function orbitZones(r,side=0){
 const z=r+counterStrike.orbitGap
 return [-1,1].filter(k=>!side||k===side).map(k=>({x0:-1.8,x1:1.8,z0:k*z-.35,z1:k*z+.35,yaw:-Math.PI/2,div:0}))
}
/* The escort squadrons that make up exactly three ships, or null. sizes in fleet order. */
export function threeOf(sizes){
 for(let m=1;m<1<<sizes.length;m++){
  const pick=sizes.map((_,i)=>i).filter(i=>m>>i&1)
  if(pick.reduce((n,i)=>n+sizes[i],0)===3)return pick
 }
 return null
}
/* One round of the fight for a cargo ship: D6 + boats aboard against its D6. crit(diff) is the total that harms the target. */
export function holdFight(boats,a,d,check,crit){
 const diff=a+boats-d
 if(!diff)return {boats,result:'drawn',diff}
 if(check>=crit(diff))return {boats:0,result:'destroyed',diff}
 if(diff>0)return {boats,result:'captured',diff}
 return {boats:Math.max(0,boats+diff),result:boats+diff>0?'fighting':'repelled',diff}
}
/* 50 points each to whoever owns one. A Renegade ship that left by another edge pays the Imperials. */
export function cargoOwner(s,atk){
 if(s.dead)return null
 return s.team===atk||s.off&&!s.escaped?atk:1-atk
}
export const cargoScore=(ships,team,atk)=>ships.filter(s=>s.gasHold&&cargoOwner(s,atk)===team).length*counterStrike.worth
export const cargoTally=(ships,atk)=>{
 const holds=ships.filter(s=>s.gasHold),n=t=>holds.filter(s=>cargoOwner(s,atk)===t).length
 return 'Cargo ships · Imperial '+n(atk)+' · Renegade '+n(1-atk)+' · 50 VP each'
}
