import {build,material} from 'lib/mesh';
export {attributes} from 'lib/mesh';
export const local=true;
export const schema='bool';
export const shader=material();
export function mesh(m){build(m,g=>{
 g.flat();g.color(.36,.026,51);g.sphere([0,0,0],[.39,.29,.38],9);
 for(let i=0;i<19;i++){g.save();g.rotate(0,i*2.4,0);g.color(.31+.08*(i%3),.02,60);g.sphere([.04,.14*Math.sin(i*4),.26],[.15,.16,.13+.04*Math.sin(i)],6);g.restore()}
 g.metalness(.5);for(let i=0;i<6;i++){g.save();g.rotate(0,i*Math.PI/3,0);g.color(.26,.02,65);g.box([-.1,.04,.16],[.09,.22,.38],.014);g.color(.52,.17,31);g.box([-.08,.19,.18],[.08,.25,.34],.012);g.color(.56,.04,71);for(let s of [-1,1])g.cylinder([s*.045,.17,.32],[s*.045,.17,.48],.027,.022,8);g.restore()}
 for(let i=0;i<3;i++){let x=(i-1)*.12;g.color(.27,.02,60);g.cylinder([x,.17,0],[x,.39+i*.035,0],.063,.045,8);g.color(.86,.17,75);g.cylinder([x,.39+i*.035,0],[x,.4+i*.035,0],.03,.03,8)}
})}
