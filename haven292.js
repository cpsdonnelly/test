import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material()
export function mesh(m){build(m,g=>{
 const pearl=()=>{g.color(.85,.041,95);g.metalness(.24);g.emissive(.5,.02,85,.18)},gold=()=>{g.color(.7,.115,71);g.metalness(.65)},gem=()=>{g.color(.59,.17,224);g.emissive(.6,.13,210,.45)}
 pearl();g.lathe([[0,-.48],[.06,-.21],[.13,-.11],[.155,.025],[.08,.12],[.027,.38],[0,.49]],24)
 gold();g.torus([0,0,0],[0,1,0],.245,.018,36);g.torus([0,.06,0],[0,1,0],.134,.014,32)
 for(let j=0;j<4;j++){g.save();g.rotate(0,j*Math.PI/2,0);pearl();g.sphere([.22,0,0],[.195,.045,.058],16);g.tube([[.33,0,0],[.41,.07,.02],[.425,.18,.045],[.39,.27,.075],[.33,.34,.115]],[[.06,.035],[.05,.027],[.04,.023],[.025,.014],[.002,.002]],10);gold();g.sphere([.285,.037,0],[.065,.024,.035],14);gem();g.sphere([.285,.053,0],[.047,.023,.026],14);g.sphere([.112,.092,0],[.033,.05,.025],12);g.restore()}
})}
