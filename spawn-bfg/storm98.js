import {fractionVP,unitVP,scoreHull79} from './victory.js'
// XR 98 on the 180 x 120 table, in table units (10cm). The exit is the far half of the right short edge.
const HW=9,HD=6;
export function exit98(s,p){
 if(p.x<HW)return false;const a=p.pts?.at(-2),x=a?.x??a?.[0]??s.x,z=a?.z??a?.[1]??s.z;
 const crossing=z+(p.z-z)*(HW-x)/(p.x-x||.0001);return crossing>=-HD&&crossing<=0
}
// XR14 p.98: both thresholds are of the whole defending fleet's points, convoy included. Destroyed transports score
// VP like any squadron; evacuated transports count toward the defender's 25% (crippled ships and squadrons excluded).
export function count98(g,pts,hurt){let saved=0,lost=0,live=0,out=0,vp=0,total=0;
 for(const u of g.units)if(u.team!==g.atk){const a=u.ships;for(const q of a)total+=pts(q)
 if(a[0].transport)for(const q of a){if(q.escaped)saved++;else if(q.dead||q.lost)lost++;else if(!q.off)live++}
 if(u.escort||a[0].transport){const dead=a.filter(q=>q.dead||q.lost).length;vp+=unitVP(u.pts,a.length,dead,a.every(q=>q.off||q.dead)&&!a.some(q=>q.escaped));if(dead*2<a.length)for(const q of a)if(q.escaped)out+=pts(q)}
 else for(const q of a){if(q.escaped){if(!hurt(q))out+=pts(q)}else vp+=scoreHull79(pts(q),q.dead||q.lost,hurt(q),q.disengaged)}
 }
 const raid=lost>=8&&vp*2>=total,run=saved>=5&&out*4>=total;
 return {done:!live||raid||run,winner:(raid!==run?raid:lost>=saved)?g.atk:1-g.atk,line:`Cargo ${saved}/5 safe · ${lost}/8 lost\nFleet ${out}/${Math.ceil(total/4)} out · ${vp}/${Math.ceil(total/2)} VP`}
}
// XR14 Navigate the Storm: sixteen rifts of the printed size (core s.39: D3 x 10 by D3 x 5cm), each at least 10cm
// from any other rift; nothing else on the table. A rift's reach is its long half-axis, so the gap check is safe at any turn.
const reach=(q)=>Math.max(q.a??.5,q.b??.25)
export function clear98(a,x,z,P={a:.5,b:.25}){const r=reach(P);return Math.abs(x)<=HW-r&&Math.abs(z)<=HD-r&&a.every(q=>Math.hypot(x-q.x,z-q.z)>=reach(q)+r+1)}
export function field98(a,P={a:.5,b:.25}){
 for(let k=0;k<2000;k++){const x=(Math.random()*2-1)*HW,z=(Math.random()*2-1)*HD;if(clear98(a,x,z,P))return [x,z]}
 return null
}
