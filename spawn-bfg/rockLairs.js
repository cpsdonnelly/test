/* Groups asleep in asteroid fields. Who Goes There?, Warp Rift 14 pp.29-30, and Fannon's Patrol, Warp Rift 21 p.24.
   Places are in table units (10cm) from the middle of a 180 by 120cm table. */
export const whoGoes={
 large:{x:-5,z:-.9},small:{x:-1,z:-.7},wake:-1,ping:6,
 clusters:[{x:6.6,z:-4.75,a:1.65,b:.85},{x:6.6,z:-.6,a:1.6,b:2},{x:6.5,z:3.8,a:1.5,b:1.2}],
 stray:{x:1.3,z:4.4,a:1.3,b:.8}
}
export const patrol={
 gap:.5,types:3,forces:2,sight:4.5,patience:5,
 fields:[-4.75,.25,5.25].map(x=>({x,z:5.25,a:1.25,b:.75}))
}
/* The gas planet stands 5cm in from both edges of its corner. */
export const cornerWorld=(r,w,h)=>({x:-w+patrol.gap+r,z:-h+patrol.gap+r})
/* One die a type: 2 to 5 gives that many, 1 and 6 none. */
export const rollForce=(types,roll)=>types.map(cls=>{const v=roll();return {cls,v,n:v===1||v===6?0:v}})
export const forceSize=rows=>rows.reduce((n,r)=>n+r.n,0)
/* The patrol has reached the small planet's orbit: in its gravity well, or level with it, 60cm from the rear clusters. */
export const reached=(ships,world)=>ships.some(s=>s.x>=whoGoes.wake||!!world&&Math.hypot(s.x-world.x,s.z-world.z)<=world.r+world.well)
/* A ship's first six points at a cluster at random; its second confirms ships in that same cluster. */
export function scan(ship,v,pick,lairs){
 if(v<whoGoes.ping||ship.pings>=2||!lairs.length)return null
 if(!ship.pings)return {pings:1,at:lairs[pick%lairs.length].at}
 return {pings:2,at:ship.pingAt}
}
export const lairBox=f=>({x0:f.x-f.a,x1:f.x+f.a,z0:f.z-f.b,z1:Math.min(6,f.z+f.b),yaw:0,div:0})
/* A computer captain springs once a ship is close, or tired of waiting. */
export const springs=(f,foes,turn)=>turn>=patrol.patience||foes.some(s=>Math.hypot(s.x-f.x,s.z-f.z)<=patrol.sight)
export const asleep=lairs=>(lairs||[]).filter(l=>!l.done)
export const nearestLair=(lairs,s)=>asleep(lairs).map(l=>l.field).sort((a,b)=>Math.hypot(a.x-s.x,a.z-s.z)-Math.hypot(b.x-s.x,b.z-s.z))[0]??null
const heap=ships=>ships.find(s=>s.heap)
export const heapFate=ships=>{const h=heap(ships);return !h?'':h.dead?'destroyed':h.disengaged?'gone':'intact'}
export const heapReport=ships=>{const h=heap(ships);return !h?'':h.dead?'The Hulk is destroyed':h.disengaged?'The Hulk left the table':'The Hulk survives · '+h.hp+'/'+h.maxHp+' hits'}
