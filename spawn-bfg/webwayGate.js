import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,detailRange=[.25,1],shader=material()
/* An upright wraithbone ring with a lit membrane, for The Shattered Gate. */
export function mesh(m,lod){build(m,g=>{
 const bone=[.86,.03,88],dark=[.42,.05,200],gem=[.55,.16,230],n=lod>=.55?18:12,R=.4
 g.metalness(.15);g.roughness(.42)
 const at=(a,r)=>[Math.cos(a)*r,Math.sin(a)*r,0]
 for(let i=0;i<n;i++){
  const a=i/n*2*Math.PI,b=(i+1)/n*2*Math.PI
  g.color(...bone);g.cylinder(at(a,R),at(b,R),.062,.062,8)
  g.color(...dark);g.cylinder(at(a,R*.86),at(b,R*.86),.02,.02,6)
 }
 for(let i=0;i<8;i++){
  const a=i/8*2*Math.PI
  g.color(...bone);g.cylinder(at(a,R),at(a+.16,R*1.42),.045,.006,7)
  g.save();g.emissive(...gem,1.4);g.color(...gem);g.cylinder([Math.cos(a)*R,Math.sin(a)*R,-.075],[Math.cos(a)*R,Math.sin(a)*R,.075],.024,.024,8);g.restore()
 }
 g.save();g.emissive(.6,.17,240,1.1);g.color(.5,.16,240);g.cylinder([0,0,-.008],[0,0,.008],R*.86,R*.86,n);g.restore()
})}
