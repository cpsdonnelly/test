/* When a ship that has to get away should go All Ahead Full.
   Compare staying at cruising speed with sprinting: the chance of living through the enemy's answer, times how
   far the ship has come. Outrunning the guards into guns scores badly; an open lane, or attackers who have
   passed or are tied up by the guards, scores well. These are AI weights, not mission rules. */
export const escapeWeights={begun:.4,later:.5,behind:.4,engaged:.6,near:3,gain:.02}

export function makeEscapeTiming({alive,onTable,threat,shields,nextSpot,reach,forward,travel,leaves}){
 /* Damage the ship can expect at a spot, in shares of its own hull and shields. */
 function danger(g,s,x,z){
  const spot={...s,x,z},guards=g.ships.filter(q=>q.team===s.team&&q!==s&&alive(q)&&onTable(q)&&!q.fixed&&travel(q)==null)
  let sum=0
  for(const t of g.ships){
   if(t.team===s.team||!alive(t)||!onTable(t)||t.hulk||!!t.low!==!!s.low)continue
   const [ax,az]=nextSpot(t),gap=Math.hypot(x-ax,z-az)||.01,[fx,fz]=forward(t)
   let share=(t.fixed||(fx*(x-ax)+fz*(z-az))/gap>-.5)?1:escapeWeights.behind
   // guns must fire at the nearest enemy unless a Leadership test is passed, so a closer guard draws fire
   if(guards.some(q=>{const d=Math.hypot(q.x-ax,q.z-az);return d<gap&&d<=escapeWeights.near}))share*=escapeWeights.engaged
   const now=threat({...t,x:ax,z:az},spot),step=Math.min(1,reach(t)/gap)
   const soon=t.fixed?now:threat({...t,x:ax+(x-ax)*step,z:az+(z-az)*step},spot)
   sum+=share*Math.max(now,escapeWeights.later*soon)
  }
  return sum/Math.max(1,s.hp+shields(s))
 }
 function worth(g,s,length){
  const [fx,fz]=forward(s),x=s.x+fx*length,z=s.z+fz*length,exit=leaves(s,x,z)
  if(exit!=null)return exit?1:0
  const far=Math.max(0,Math.min(1,travel(s,x,z)??0))
  return Math.exp(-danger(g,s,x,z))*(escapeWeights.begun+(1-escapeWeights.begun)*far)
 }
 /* `bonus` is the extra distance All Ahead Full is expected to add; `least` is the smallest gain worth the lost guns. */
 const sprint=(g,ships,bonus,least=escapeWeights.gain)=>{
  let gain=0
  for(const s of ships){const cruise=reach(s);gain+=worth(g,s,cruise+bonus)-worth(g,s,cruise)}
  return gain>least*ships.length
 }
 return {sprint,danger}
}
