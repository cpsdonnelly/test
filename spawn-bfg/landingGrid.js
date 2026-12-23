import {scenarioRules} from './scenarioHooks.js'
import {zones526} from './charter526.js'
import {footprint} from './bases.js'
export function bands(B,s){
 if(s.band)return [s.band]
 const c=B.sheet||{zones:t=>zones526("fleet",t,1)}, [w,h]=c?.table||[180,120]
 const areas=(c?.zones(s.team)||[]).map(q=>[q.x0*120/w,q.z0*80/h,q.x1*120/w,q.z1*80/h,q.yaw]).filter(q=>q.every(Number.isFinite))
 if(areas.length)return s.column!=null&&areas[s.column]?[areas[s.column]]:areas
 return [s.team?[-6,-4,6,-2,s.zoneYaw]:[-6,2,6,4,s.zoneYaw]]
}
export const mobileHull=s=>!s.line1403&&!s.rescue&&!s.cargo1400&&!s.fixed&&!s.defence
export function landing(B,group,p){
 const ships=group.filter(mobileHull),r=Math.max(...ships.map(s=>footprint(s))),gap=2*r+.012
 if(!ships.length)return null
 const apart=ships[0].team===1?(scenarioRules({scen:B.sheet?.k}).gap||0)/15:0
 for(const [x0,z0,x1,z1,yaw] of bands(B,ships[0])){
 if(p[0]<x0||p[1]<z0||p[0]>x1||p[1]>z1)continue
 const dx=Math.cos(yaw),dz=-Math.sin(yaw),span=(ships.length-1)*gap/2
 const hx=Math.abs(dx)*span+r,hz=Math.abs(dz)*span+r
 const x=Math.max(x0+hx,Math.min(p[0],x1-hx)),z=Math.max(z0+hz,Math.min(p[1],z1-hz))
 const spots=ships.map((s,i)=>({s,x:x+dx*(i*gap-span),z:z+dz*(i*gap-span),yaw}))
 if(spots.every(t=>t.x>=x0+r-.0001&&t.x<=x1-r+.0001&&t.z>=z0+r-.0001&&t.z<=z1-r+.0001&&!B.ships.some(q=>!ships.includes(q)&&(q.landed||!mobileHull(q))&&Math.hypot(q.x-t.x,q.z-t.z)<footprint(q)+footprint(t.s)+(q.team===t.s.team&&mobileHull(q)?apart:0)-1e-6)&&!B.terrain.some(q=>{const a=t.x-q.x,b=t.z-q.z,c=Math.cos(q.rot||0),d=Math.sin(q.rot||0);return ((a*c+b*d)/((q.r||q.a)+r))**2+((b*c-a*d)/((q.r||q.b)+r))**2<1})))return spots
 }
 return null
}
export function commitSpots(spots){for(const {s,x,z,yaw} of spots)Object.assign(s,{x,z,zoneYaw:yaw,landed:true})}
