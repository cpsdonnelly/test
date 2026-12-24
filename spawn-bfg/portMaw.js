/* Port Maw, Battlefleet Gothic Invasion p.8-9. The station is 2 feet across; the page suggests a stack of books. */
export const portRadius=3
export const portReach=3
export const castOff=1
export const thrusterStep=.5
/* Berths around the station, each nose pointing out and each unit's ships together; a second row takes what the first cannot. */
export function berths(ships,r=portRadius,gap=.12){
 const reach=(s,row)=>r+row*.8+s.base+.02,arc=(s,row)=>(2*s.base+gap)/reach(s,row),full=2*Math.PI
 const units=new Set(ships.map(s=>s.unit)).size,room=full-ships.reduce((n,s)=>n+arc(s,0),0),pad=Math.max(0,room/units)
 const out=[];let row=0,at=0,last=null
 for(const s of ships){
  if(last&&s.unit!==last)at+=pad
  if(at+arc(s,row)>full+1e-9){row++;at=0}
  const a=at+arc(s,row)/2,d=reach(s,row);at+=arc(s,row);last=s.unit
  out.push({s,x:d*Math.sin(a),z:d*Math.cos(a)})
 }
 return out
}
export const portGap=s=>Math.hypot(s.x,s.z)-s.base-portRadius
