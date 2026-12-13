import {build,material} from 'lib/mesh';
export {attributes} from 'lib/mesh';export const schema='bool';export const local=true;export const shader=material();
export function mesh(m){build(m,g=>{
 g.flat();g.color(.31,.025,65);g.sphere([0,0,0],[.36,.32,.42],9);g.metalness(.48);
 for(let i=0;i<18;i++){g.save();g.rotate(.13*Math.sin(i*3),i*2.4,.15*Math.sin(i));g.translate(0,.12*Math.cos(i*2.4),.26);g.color(.39,.05,42);g.box([-.1,-.13,-.08],[.1,.12,.15],.024);g.color(i%3?[.48,.13,32]:[.72,.14,80]);g.box([-.075,.09,-.06],[.07,.15,.14],.01);g.color(.27,.02,65);for(let k=-1;k<2;k++)g.cylinder([k*.05,.045,.1],[k*.05,.045,.205],.018,.018,8);g.restore()}
 for(let i=-1;i<=1;i++){g.color(.32,.03,69);g.box([i*.145-.06,.19,-.19],[i*.145+.06,.34,.12],.014);for(let j=0;j<3;j++){g.color(.52,.15,32);g.cylinder([i*.145,.3,j*.075-.06],[i*.145,.46-.04*Math.abs(i),j*.075-.06],.035,.042,9);g.color(.91,.15,72);g.sphere([i*.145,.46-.04*Math.abs(i),j*.075-.06],[.033,.012,.033],8)}}
})}
