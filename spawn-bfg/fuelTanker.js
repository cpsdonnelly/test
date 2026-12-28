import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material()
/* Super Heavy Fuel Transport: four long pressure tanks slung in an open cradle, bridge aft. */
export function mesh(m,lod){build(m,g=>{
 const steel=()=>g.color(.42,.04,235),brass=()=>g.color(.74,.125,78),red=()=>g.color(.48,.16,28),pale=()=>g.color(.78,.03,85),light=()=>g.color(.91,.09,161)
 const b=(x,y,z,w,h,d,r=.008)=>g.box([x-w,y-h,z-d],[x+w,y+h,z+d],r)
 steel();b(0,0,0,.035,.035,.4,.01)
 b(0,.01,-.4,.1,.07,.045,.02);brass();b(0,.01,-.448,.055,.035,.012)
 for(const s of [-1,1])for(const y of [-.07,.07]){
  pale();g.cylinder([s*.085,y,-.31],[s*.085,y,.17],.066);g.cylinder([s*.085,y,-.345],[s*.085,y,-.31],.036,.066);g.cylinder([s*.085,y,.17],[s*.085,y,.205],.066,.036)
  red();for(const z of [-.22,.08])g.torus([s*.085,y,z],[0,0,1],.067,.006)
  brass();g.cylinder([s*.085,y,-.36],[s*.085,y,-.345],.014)
 }
 for(let j=0;j<5;j++){const z=-.3+j*.115;steel();b(0,0,z,.156,.012,.01,.003);b(0,.146,z,.09,.008,.008,.003);b(0,-.146,z,.09,.008,.008,.003);for(const s of [-1,1])b(s*.157,0,z,.008,.13,.01,.003)}
 steel();b(0,.01,.285,.115,.095,.075,.02);red();b(0,.12,.29,.07,.025,.05);steel();b(0,.17,.3,.045,.035,.035);light();b(0,.178,.262,.036,.009,.005,.002)
 steel();g.cylinder([0,.145,-.02],[0,.18,-.02],.03,.024);brass();for(const x of [-.012,.012])g.cylinder([x,.178,-.02],[x,.178,-.085],.006)
 for(const s of [-1,1]){steel();g.cylinder([s*.06,.01,.355],[s*.06,.01,.41],.042,.054);brass();g.torus([s*.06,.01,.41],[0,0,1],.05,.007);light();g.cylinder([s*.06,.01,.411],[s*.06,.01,.414],.038)}
})}
