/* Cerberus Scenario 2: Warp Space, BFG Magazine 14 p.20-22. Data and sums only. */
export const warpSpace={far:30,hold:4,parts:5,inset:1.5,depth:1.5,near:1,turns:8}
/* "Unless you roll a 4+, the warp currents suddenly surge and block the effect of your fire": one die for each weapon system. */
export function warpShots(shots,distance,roll){
 const rows=shots.map(q=>({q,v:distance(q.m)>warpSpace.far+1e-6?roll():null})),ok=r=>r.v===null||r.v>=warpSpace.hold
 return {kept:rows.filter(ok).map(r=>r.q),lost:rows.filter(r=>!ok(r)).map(r=>r.q),dice:rows.filter(r=>r.v!==null).map(r=>({v:r.v,hit:ok(r)}))}
}
/* The fleets' strips on the map: 15cm deep, 15cm short of each end. `top` is Fleet A. */
export const warpStrip=(top,w,h)=>({x0:-w+warpSpace.inset,x1:w-warpSpace.inset,z0:top?-h:h-warpSpace.depth,z1:top?warpSpace.depth-h:h})
export const inStrip=(Z,x,z)=>x>=Z.x0&&x<=Z.x1&&z>=Z.z0&&z<=Z.z1
/* Shields Collapse, or the 10 (Eldar) and 9 (Necrons) that stand in for it. */
export const collapses=s=>Number(!!s.shieldsGone)+(s.faction==='necrons'?s.crit?.monument||0:0)
/* Both sides are forced to disengage at the end: a tenth of an unhurt ship's worth, as for any that leaves. Cripples already pay their quarter. */
export const tideScore=(ships,team,worth,spared)=>ships.reduce((n,s)=>n+(s.team!==team&&spared(s)?Math.floor(worth(s)/10):0),0)
