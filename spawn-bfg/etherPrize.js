import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material()
export function mesh(m){build(m,g=>{
 const dark=()=>g.color(.33,.066,283),shell=()=>g.color(.56,.105,288),gold=()=>g.color(.77,.112,80),light=()=>g.color(.86,.12,181)
 dark();g.sphere([0,0,.058],[.19,.217,.39]);shell();g.sphere([0,.125,.145],[.13,.16,.245]);
 for(const side of [-1,1]){
  g.save();g.translate(side*.239,0,0);g.rotate(0,-side*.18,0)
  dark();g.sphere([0,0,0],[.135,.145,.412]);shell();g.sphere([0,.055,-.02],[.142,.128,.346]);
  gold();g.cylinder([0,0,-.31],[0,0,-.426],.055,.033);dark();g.cylinder([0,0,-.426],[0,0,-.43],.025)
  for(let j=0;j<4;j++){const z=j*.08;gold();g.torus([0,.042,z],[0,0,1],.143-j*j*.003,.008)}
  light();g.cylinder([0,0,.343],[0,0,.404],.086,.055);g.restore()
 }
 for(let j=0;j<3;j++){const z=-.145+j*.122,y=.21+j*.059;dark();g.cylinder([0,.06,z],[0,y,z],.066,.058);gold();g.sphere([0,y,z],[.062,.042,.05]);g.cylinder([0,y,z],[0,y,z-.105],.02,.015)}
 dark();g.cylinder([0,0,-.14],[0,0,-.428],.149,.098);for(let j=0;j<4;j++){gold();g.torus([0,0,-.279-.046*j],[0,0,1],.129-.009*j,.012)}light();g.sphere([0,0,-.424],[.084,.085,.044]);
})}
