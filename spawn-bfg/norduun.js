/* The Engagement at Norduun, Warp Rift 44 p.15-17. Numbers and sums only; distances in cm. */
export const norduun={goal:230,near:15,torps:30,fade:4,lance:5,transport:50}
/* "-1 at 15 - 30 cm range, -2 at 30 - 45 cm range, -3 at 45 - 60 cm range"; anything farther keeps the -3. */
export const trackPenalty=cm=>cm<=norduun.near+1e-6?0:cm<=30+1e-6?1:cm<=45+1e-6?2:3
/* The printed boxes in metres from the table's centre, by force; the arrows give the bearings. */
const box=(x0,x1,z0,z1,yaw)=>({x0,x1,z0,z1,yaw,div:0})
export const norduunZones={
 imperial:box(3,9,1.5,6,Math.PI/4),A:box(-9,-6,1.5,6,-Math.PI/4),
 B:box(3,9,-6,-4.5,Math.PI*.75),convoy:box(-6,-3,-6,-4.5,-Math.PI/2)}
/* 230 exactly is not printed; it goes with "above", the points having been reached. */
export function norduunVerdict(points,cruiser){
 const hit=points>=norduun.goal,side=hit?'a':'d'
 return {side,text:(hit===cruiser?'Major':'Marginal')+(hit?' Imperial':' Chaos')+' Victory'}
}
export const grandCruiser=ships=>ships.find(s=>s.grandCruiser)
export const norduunResult=(ships,points)=>norduunVerdict(points,!grandCruiser(ships)?.dead)
/* "Must move generally towards the warp gate edge": no step back while the bow points that way, no other edge. */
export const convoyStrays=(s,x,off,halfWidth,bow)=>!!s?.norduunCargo&&(off&&x<=halfWidth||bow>.01&&x<s.x-1e-6)
export const convoyLeft=(ships,alive)=>ships.filter(s=>s.norduunCargo&&alive(s)).length
/* Points towards 230 and the flagship's hull, for the AI. */
export function norduunProgress(ships){
 const g=grandCruiser(ships);if(!g)return 0
 const lost=ships.filter(s=>s.norduunCargo&&s.dead).length*norduun.transport
 return .5*Math.min(1,lost/norduun.goal)-.35*(g.dead?1:1-g.hp/g.maxHp)
}
