import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material()
export function mesh(m,lod){build(m,g=>{
 const b=(x,y,z,w,h,d,l,c=0.07,t=288)=>{g.color(l,c,t);g.box([x-w,y-h,z-d],[x+w,y+h,z+d],.011)}
 b(0,0,0,.15,.108,.39,.32);b(0,.104,.19,.112,.08,.13,.53);b(0,0,-.405,.09,.07,.09,.65,.13,185)
 for(const side of [-1,1]){g.save();g.rotate(0,-side*.27,0);b(.22*side,0,0,.095,.137,.42,.42);b(.22*side,.14,0,.05,.01,.37,.73,.13,179);for(let i=0;i<7;i++)b(.32*side,0,i*.08-.24,.055,.061,.024,.72,.1,80);g.restore()}
 for(let i=0;i<3;i++){b(0,.151,i*.112-.27,.069,.047,.047,.62);b(0,.156,i*.112-.32,.026,.026,.05,.83,.13,170)}
})}
