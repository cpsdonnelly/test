import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material()
export function mesh(m,lod){build(m,g=>{
 const steel=()=>g.color(.42,.04,235),brass=()=>g.color(.74,.125,78),red=()=>g.color(.48,.16,28),light=()=>g.color(.91,.09,161)
 const b=(x,y,z,w,h,d,r=.008)=>g.box([x-w,y-h,z-d],[x+w,y+h,z+d],r)
 steel();b(0,0,.08,.215,.131,.351,.035);red();b(0,.145,.23,.17,.065,.131);steel();b(0,.235,.282,.073,.062,.08);brass();b(0,.302,.28,.127,.025,.054);light();b(0,.306,.224,.11,.009,.006,.003)
 for(const s of [-1,1]){
  steel();b(s*.237,-.042,-.115,.084,.091,.35,.024);red();b(s*.237,.044,-.352,.09,.035,.104);brass();b(s*.237,.005,-.46,.094,.09,.026)
  for(let j=0;j<3;j++){const z=.061+j*.068;red();b(s*.248,0,z,.055,.066,.03);brass();g.cylinder([s*.295,0,z],[s*.345,0,z],.018)}
  for(let j=0;j<2;j++){const z=-.29+j*.21;steel();b(s*.26,.11,z,.05,.07,.053);brass();g.cylinder([s*.26,.17,z],[s*.17,.34,z],.031);g.cylinder([s*.17,.34,z],[s*.072,.34,z-.06],.022);steel();g.cylinder([s*.072,.34,z-.06],[s*.072,.239,z-.06],.009);brass();b(s*.072,.229,z-.06,.022,.012,.02)}
  for(let j=0;j<5;j++){steel();b(s*.188,-.02,-.391+j*.075,.052,.021,.016);light();b(s*.14,-.01,-.391+j*.075,.009,.016,.011,.003)}
  steel();g.cylinder([s*.115,0,.399],[s*.115,0,.475],.073,.089);brass();g.torus([s*.115,0,.475],[0,0,1],.082,.011);light();g.cylinder([s*.115,0,.477],[s*.115,0,.48],.062)
 }
 steel();g.cylinder([0,.122,.025],[0,.199,.025],.086,.072);red();b(0,.21,.025,.062,.03,.045);for(const x of [-.037,0,.037]){brass();g.cylinder([x,.21,0],[x,.21,-.079],.011)}
})}
