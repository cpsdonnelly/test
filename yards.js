// Built around a central elevator. Two long cradles distinguish the open repair dock.
import {build,material} from 'lib/mesh';
export {attributes} from 'lib/mesh';
export const schema='u8';export const local=true;export const shader=material();
export function mesh(m,lod,t){const dry=t.yards===1,infested=t.yards===3;build(m,g=>{
 const hull=()=>{g.color(.42,.028,238);g.emissive(0,0,0,0);g.metalness(.62)},brass=()=>{g.color(.74,.119,73);g.metalness(.75)},lamp=()=>{g.color(.91,.08,78);g.emissive(.88,.14,64,3)};
 hull();g.cylinder([0,-.43,0],[0,.34,0],.105,.065,10);g.cylinder([0,-.22,0],[0,.14,0],.18,.16,12);brass();g.torus([0,.14,0],[0,1,0],.135,.026,16);lamp();g.sphere([0,.33,0],.038,8);
 if(dry){for(const x of [-.26,.26]){hull();g.box([x-.065,-.09,-.49],[x+.065,.07,.49],.022);for(let i=0;i<5;i++){let z=i*.2-.4;brass();g.box([x-.08,-.1,z-.026],[x+.08,.15,z+.026],.012);lamp();g.box([x-.045,.151,z-.015],[x+.045,.165,z+.015]);}hull();g.box([-.28,-.08,-.075],[.28,.045,.075],.018)}}
 else{hull();g.torus([0,0,0],[0,1,0],.373,.079,24);brass();g.torus([0,.047,0],[0,1,0],.427,.021,24);
 for(let i=0;i<8;i++){g.save();g.rotate(0,i*Math.PI/4,0);hull();g.box([-.036,-.05,.13],[.036,.05,.39],.01);g.box([-.072,-.105,.307],[.072,.106,.455],.018);brass();g.cylinder([0,.102,.37],[0,.13,.37],.052,.045,8);lamp();g.sphere([0,.13,.37],.024,8);g.restore()}}
 if(infested)for(let i=0;i<6;i++){g.save();g.rotate(0,1.0472*i,0);g.color(.43,.13,331);g.tube([[0,.19,.04],[.08,.16,.23],[.02,.13,.36],[-.022,-.02,.43]],.034,8);g.color(.73,.15,109);g.sphere([.07,.18,.24],[.055,.074,.052],10);g.restore()}
})}
