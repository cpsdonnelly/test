import {fractionVP,unitVP,scoreHull79} from './victory.js'
// XR 98. Distances in metres. The exit is the right edge of the marked strip.
export function exit98(s,p){
 if(p.x<6)return false;const a=p.pts?.at(-2),x=a?.x??a?.[0]??s.x,z=a?.z??a?.[1]??s.z;
 const crossing=z+(p.z-z)*(6-x)/(p.x-x||.0001);return crossing>=-4&&crossing<=0
}
export function count98(g,pts,hurt){let saved=0,lost=0,live=0,out=0,vp=0;
 for(const u of g.units)if(u.team!==g.atk){const a=u.ships;
 if(a[0].transport){for(const q of a){if(q.escaped)saved++;else if(q.dead||q.lost)lost++;else if(!q.off)live++}continue}
 if(u.escort){const dead=a.filter(q=>q.dead||q.lost).length;vp+=unitVP(u.pts,a.length,dead,a.every(q=>q.off||q.dead)&&!a.some(q=>q.escaped));if(dead*2<a.length)for(const q of a)if(q.escaped)out+=pts(q)}
 else for(const q of a){if(q.escaped){if(!hurt(q))out+=pts(q)}else vp+=scoreHull79(pts(q),q.dead||q.lost,hurt(q),q.disengaged)}
 }
 const raid=lost>=8&&vp*2>=g.convoy98,run=saved>=5&&out*4>=g.convoy98;
 return {done:!live||raid||run,winner:(raid!==run?raid:lost>=saved)?g.atk:1-g.atk,line:`Cargo ${saved}/5 safe · ${lost}/8 lost\nEscort ${out}/${Math.ceil(g.convoy98/4)} out · ${vp}/${Math.ceil(g.convoy98/2)} VP`}
}
// My pick: compact 10 x 5 cm rifts so sixteen fit on the scaled mat.
const room=(a,x,z)=>Math.abs(x)<=5.5&&Math.abs(z)<=3.5&&a.every(q=>Math.hypot(x-q.x,z-q.z)>=2)
function slots(a){const free=[];for(let i=0;i<6;i++)for(let j=0;j<4;j++){const x=-5.25+i*2.1,z=-3.3+j*2.2;if(room(a,x,z))free.push([x,z])}return free}
export function clear98(a,x,z){return room(a,x,z)&&slots([...a,{x,z}]).length>=15-a.length}
export function field98(a){const v=slots(a);return v[Math.floor(Math.random()*v.length)]}
