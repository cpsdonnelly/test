import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material()
export function fortress(m,marine){build(m,g=>{
 const brass=()=>{g.color(.705,.115,79);g.metalness(.62)},stone=()=>{g.color(.51,.035,245);g.metalness(.32)},red=()=>g.color(.43,.13,marine?260:25),lamp=()=>g.color(.94,.10,74)
 stone();g.lathe([[0,-.42],[.075,-.21],[.16,-.10],[.185,.06],[.125,.15],[.06,.24],[0,.26]],24);brass();g.torus([0,0,0],[0,1,0],.345,.018,40)
 for(let i=0;i<4;i++){g.save();g.rotate(0,i*Math.PI/2,0);stone();g.box([-.09,-.071,-.4],[.09,.083,-.07],.018);g.box([-.158,-.06,-.392],[.158,.06,-.275],.016);red();g.box([-.136,.06,-.38],[.136,.082,-.29],.006);brass();g.box([-.155,-.034,-.405],[.155,.033,-.39],.004);stone();g.box([-.128,-.022,-.408],[.128,.023,-.4]);for(let j=-2;j<=2;j++){lamp();g.box([j*.045-.014,-.006,-.412],[j*.045+.014,.007,-.407]);stone();g.box([j*.049-.012,.075,-.372],[j*.049+.012,.097,-.324],.004);brass();g.cylinder([j*.049,.091,-.35],[j*.049,.091,-.401],.006)}for(const k of [-1,1]){stone();g.cylinder([.117*k,-.108,-.282],[.117*k,.135,-.282],.046,.032,8);red();g.cylinder([.117*k,.135,-.282],[.117*k,.21,-.282],.037,.003,8);brass();g.box([k*.054-.008,.083,-.27],[k*.054+.008,.093,-.125]);stone();g.box([k*.054-.02,.123,-.09],[k*.054+.02,.30,-.045],.008);brass();g.cylinder([k*.054,.30,-.068],[k*.054,.39,-.068],.024,.002,8)}g.restore()}
 stone();g.cylinder([0,.16,0],[0,.34,0],.073,.055,8);red();g.cylinder([0,.34,0],[0,.48,0],.061,.001,8)
})}
export function mesh(m){fortress(m,false)}
