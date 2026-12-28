/* Choir of a Thousand Voices (Warp Rift 9 p.31-33). The Black Ship crosses the length of the table
   while the Chaos cruisers try to desecrate it by hit and run. */
export const choir={
 close:1.5,      /* the escort sets up within 15 cm of the Black Ship */
 clear:4.5,      /* and the markers no nearer than 45 cm to an Imperial vessel */
 reach:1.5,      /* the rite needs a hit and run attack within 15 cm */
 repelled:1,     /* a raid that rolls this fails, as normal */
 corrupts:4
}
export const blackShipOf=ships=>ships.find(s=>s.choirShip)
export const riteTarget=(s,ships)=>{
 const t=blackShipOf(ships)
 return t&&!t.dead&&!t.off&&t.team!==s.team&&Math.hypot(t.x-s.x,t.z-s.z)<=choir.reach?t:null
}
export const riteWorks=(raid,v)=>raid>choir.repelled&&v>=choir.corrupts
/* The computer's raiders stop shooting once the shields are down, so there is a ship left to desecrate. */
export const sparesForRite=(m,t,shields,atk)=>!!t.choirShip&&!t.defiled&&m.team===atk&&shields<=0
/* It may leave only by its own short edge: the far one, or the starting one once it is a daemon ship. */
export const strandsBlackShip=(s,x,off,HW)=>!!(off&&s?.choirShip&&x*s.quest<HW)
export const markerAllowed=(x,z,ships)=>!ships.some(s=>Math.hypot(s.x-x,s.z-z)<choir.clear)
export function markerSpots(n,ships,HW,HD){
 const out=[]
 for(let i=0;out.length<n&&i<40;i++){
  const x=-HW/2+Math.floor(i/2)*3,z=i%2?HD-.2:.2-HD
  if(x<HW&&markerAllowed(x,z,ships))out.push([x,z])
 }
 return out
}
export function choirWinner(ships,atk){
 const s=blackShipOf(ships)
 if(!s||!s.dead&&!s.off)return null
 return !!s.dead===!!s.defiled?1-atk:atk
}
export function choirLine(ships){
 const s=blackShipOf(ships)
 if(!s)return ''
 if(s.dead)return s.defiled?'Daemon ship destroyed · Imperial minor victory':'Black Ship destroyed · Chaos minor victory'
 if(s.off)return s.defiled?'Daemon ship escapes · Chaos major victory':'Black Ship escapes · Imperial major victory'
 return s.defiled?'Black Ship desecrated':'Black Ship still running'
}
