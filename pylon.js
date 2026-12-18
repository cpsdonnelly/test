import { build, material } from 'lib/mesh';
export { attributes } from 'lib/mesh';
export const schema='bool';
export const local=true;
export const shader=material();
export function mesh(m){build(m,g=>{
  g.color(.32,.03,155);g.metalness(.63);g.roughness(.33);
  for(let i=0;i<3;i++)g.cylinder([0,-.48+i*.09,0],[0,-.39+i*.09,0],.5-i*.07,.46-i*.07,8);
  g.color(.58,.085,85);g.torus([0,-.2,0],[0,1,0],.31,.028,24);
  for(let k=0;k<4;k++){
    g.save();g.rotate(0,k*Math.PI/2,0);g.color(.23,.02,160);
    g.hull([[.1,-.21,-.12],[.3,-.21,-.12],[.1,-.21,.12],[.3,-.21,.12],[.31,.45,0],[.2,.21,-.065],[.2,.21,.065]]);
    g.emissive(.8,.25,145,4);g.cylinder([.33,-.23,0],[.33,.23,0],.014,.009,6);g.restore();
  }
  g.emissive(.9,.23,142,5);g.sphere([0,.19,0],.145,16);g.torus([0,.18,0],[0,1,0],.2,.011,20);
});}
