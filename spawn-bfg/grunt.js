// Twin armoured landing ramps and three dorsal cupolas.
import {build,material} from 'lib/mesh';
export {attributes} from 'lib/mesh';
export const local=true;
export const schema='bool';
export const shader=material();
export function mesh(m){build(m,g=>{
 const iron=[.31,.02,60],red=[.49,.16,30],brass=[.79,.15,83];
 g.metalness(.42);g.roughness(.68);g.color(...iron);g.box([-.34,-.25,-.33],[.34,.14,.33],.05);
 for(const s of [-1,1]){g.save();g.translate(s*.23,0,0);g.color(...red);g.box([-.21,-.17,-.37],[.21,.19,.28],.035);
 g.color(...brass);g.box([-.19,-.21,-.45],[.19,.22,-.32],.022);
 g.color(...iron);g.box([-.13,-.15,-.46],[.13,.15,-.44],.01);
 for(let j=-1;j<=1;j++)g.box([-.12,j*.08-.015,-.48],[.12,j*.08+.015,-.45]);
 g.cylinder([0,0,.26],[0,0,.47],.14,.165,12);g.save();g.emissive(.77,.19,42,5);g.cylinder([0,0,.47],[0,0,.48],.124,.11,12);g.restore();g.restore()}
 for(const i of [-1,0,1]){const x=i*.25,z=i?-.13:.14;g.color(...iron);g.cylinder([x,.11,z],[x,.3,z],.114,.08,10);g.color(...brass);g.cylinder([x,.27,z],[x,.27,z-.21],.034,.03,8)}
})}
