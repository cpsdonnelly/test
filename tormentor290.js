import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material()
export function mesh(m){build(m,g=>{
 const shell=()=>{g.color(.36,.077,196);g.metalness(.66);g.emissive(0,0,0,0)},rim=()=>g.color(.72,.115,74),power=()=>{g.color(.79,.17,337);g.emissive(.68,.2,340,.7)}
 shell();g.lathe([[0,-.49],[.08,-.21],[.14,-.09],[.17,-.02],[.13,.06],[.09,.16],[.03,.37],[0,.49]],16)
 for(const y of [-.13,-.06,.06,.14]){rim();g.torus([0,y,0],[0,1,0],.15-Math.abs(y)*.3,.008,24)}
 for(let j=0;j<6;j++){g.save();g.rotate(0,j*Math.PI/3,0);shell();g.hull([[.07,-.08,-.06],[.07,.07,.06],[.12,.08,-.07],[.35,.03,.07],[.45,.14,.2],[.36,-.04,.03],[.24,-.08,.01]]);g.cylinder([.28,-.04,0],[.28,j%2?.29:-.26,0],.052,.002,8);rim();g.cylinder([.28,-.03,0],[.28,.035,0],.055,.05,8);power();g.sphere([.28,.04,0],.029,10);g.sphere([.111,.115,.013],[.017,.046,.017],10);g.restore()}
})}
