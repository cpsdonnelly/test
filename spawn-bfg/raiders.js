/* Raiders (Magazine 1 p.28-29) and Hunter, Prey (Warp Storm p.95): where hidden raiders may lie.
   Pure geometry in table units of 10 cm. The hunters' sunward edge is the low z side. */
export const raiders={
 apart:3,      /* guard counters lie at least 30 cm apart */
 sunward:4.5,  /* and no counter within 45 cm of the sunward edge */
 margin:.6,
 orbit:1.5     /* low orbit of the planetoid, from its centre */
}
const near=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)

/* Clear of planets and rocks, on the table and far enough from the sun. */
export function openSpot(p,{HW,HD,bodies=[]}){
 return Math.abs(p.x)<=HW-raiders.margin&&p.z<=HD-raiders.margin&&p.z>=-HD+raiders.sunward&&
  !bodies.some(b=>near(p,b)<b.r+raiders.margin)
}
function grid(field){
 const out=[]
 for(let z=-field.HD+raiders.sunward;z<=field.HD;z+=.5)for(let x=-field.HW+1;x<=field.HW;x+=.5)out.push({x,z})
 return out.filter(p=>openSpot(p,field))
}
/* Every place still open to a guard counter. Once none is left, counters double up, as printed. */
export function guardPlaces(taken,field){
 return grid(field).filter(p=>!taken.some(q=>near(p,q)<raiders.apart))
}
export function guardAllowed(p,taken,field){
 if(!openSpot(p,field))return false
 return !taken.some(q=>near(p,q)<raiders.apart)||!guardPlaces(taken,field).length
}
/* The computer screens the middle of the table, then spreads out. */
export function guardChoice(taken,field){
 const open=guardPlaces(taken,field)
 if(!open.length)return {x:taken[0].x,z:taken[0].z}
 const score=p=>Math.abs(p.x)+2*Math.abs(p.z)
 return open.reduce((a,b)=>score(b)<score(a)?b:a)
}
/* The rest of a squadron stands no closer to the enemy than its first ship. */
export function behindLead(lead,foes){
 const reach=p=>Math.min(...foes.map(f=>near(p,f))),limit=foes.length?reach(lead):0
 return (x,z)=>!foes.length||reach({x,z})>=limit-1e-9
}
export function facing(from,foes){
 if(!foes.length)return 0
 const f=foes.reduce((a,b)=>near(from,b)<near(from,a)?b:a)
 return Math.atan2(-(f.x-from.x),-(f.z-from.z))
}
export const dockSpot=(base,i)=>({
 x:base.x+raiders.orbit*Math.sin(i*2.4),z:base.z-raiders.orbit*Math.cos(i*2.4)
})
export const inOrbit=(s,base)=>near(s,base)<=raiders.orbit
