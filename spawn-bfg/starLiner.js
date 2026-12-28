import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material()
/* Stellar liner: a slim hull under stepped, lit passenger decks and a glazed promenade. */
export function mesh(m,lod){build(m,g=>{
 const hull=()=>g.color(.8,.02,85),steel=()=>g.color(.42,.04,235),brass=()=>g.color(.74,.125,78),blue=()=>g.color(.36,.09,255),light=()=>g.color(.93,.08,95)
 const b=(x,y,z,w,h,d,r=.008)=>g.box([x-w,y-h,z-d],[x+w,y+h,z+d],r)
 blue();b(0,-.04,.03,.095,.05,.33,.03);hull();b(0,.02,.03,.1,.035,.32,.02)
 hull();g.cylinder([0,0,-.29],[0,-.005,-.41],.07,.022);brass();g.cylinder([0,-.005,-.41],[0,-.005,-.435],.022,.006)
 const decks=[[.09,.085,.27],[.13,.07,.21],[.168,.055,.15]]
 for(const [y,w,d] of decks){
  hull();b(0,y-.02,.05,w,.017,d,.012);brass();b(0,y,.05,w+.004,.003,d+.004,.001)
  light();const n=Math.floor(d/.024);for(const s of [-1,1])for(let j=0;j<n;j++)b(s*(w+.001),y-.02,.05-d+.024+j*.048,.003,.006,.012,.001)
 }
 light();g.cylinder([0,.165,-.02],[0,.165,.12],.034);brass();for(const z of [-.02,.03,.08,.12])g.torus([0,.165,z],[0,0,1],.035,.004)
 hull();b(0,.205,.175,.04,.03,.03);steel();b(0,.212,.143,.032,.008,.004,.002)
 for(const s of [-1,1]){
  steel();for(let j=0;j<5;j++)g.cylinder([s*.104,-.005,-.16+j*.085],[s*.104,-.005,-.115+j*.085],.013)
  brass();b(s*.101,.045,.03,.003,.004,.3,.001)
  blue();b(s*.115,-.035,.29,.035,.032,.07,.012);steel();g.cylinder([s*.115,-.035,.355],[s*.115,-.035,.405],.03,.038);light();g.cylinder([s*.115,-.035,.406],[s*.115,-.035,.409],.026)
 }
 steel();g.cylinder([0,.19,-.1],[0,.21,-.1],.02,.016);brass();g.cylinder([0,.212,-.1],[0,.212,-.15],.005)
 brass();g.cylinder([0,.235,.18],[0,.3,.18],.003)
})}
