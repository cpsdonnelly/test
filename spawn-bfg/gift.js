/* Eliarenath's Gift (Warp Rift 11). An Eldar cruiser leads the Navy towards four hidden Ork divisions. */
export const gift={
 at:{x:-3,z:0},
 clear:4,     /* markers lie 40 cm or more from the Gift */
 apart:5,     /* and 50 cm from each other */
 parts:4,
 escape:100,  /* Orks: the Gift leaves by the far short edge */
 scouted:200, /* Navy: the first ship or squadron to leave by it */
 rockGap:1.4,
 durhan:{title:'Captain Durhan',ld:8,rerolls:1,pts:0},
 eldar:{title:'Eliarenath’s Gift',ld:10,rerolls:1,pts:0}
}
const gap=(a,x,z)=>Math.hypot(a.x-x,a.z-z)
export const giftMarkerAllowed=(x,z,laid,HW,HD)=>x>=gift.at.x&&x<=HW-.2&&Math.abs(z)<=HD-.2&&
 gap(gift.at,x,z)>=gift.clear&&!laid.some(p=>gap(p,x,z)<gift.apart)
export const giftMarkers=[{x:1,z:3},{x:1,z:-3},{x:6.5,z:3},{x:6.5,z:-3}]
/* D3+3 fields in the middle third, D6+4 in the far one. */
export function giftFields(d3,d6,random){
 const out=[]
 for(const [n,x0] of [[d3()+3,-3],[d6()+4,3]])for(let i=0;i<n;){
  const p={x:x0+.6+random()*4.8,z:-5.2+random()*10.4}
  if(gap(gift.at,p.x,p.z)<gift.rockGap)continue
  out.push(p);i++
 }
 return out
}
export const luring=(s,sprung)=>!!s?.lure&&!sprung
const leftFar=(s,HW)=>!s.dead&&s.off&&(s.disengaged||s.escaped)&&s.x>=HW
export function giftBonus(ships,team,atk,HW){
 if(team===atk)return ships.some(s=>s.team===atk&&leftFar(s,HW))?gift.scouted:0
 return ships.some(s=>s.lure&&leftFar(s,HW))?gift.escape:0
}
