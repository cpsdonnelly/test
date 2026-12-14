import { build,material } from 'lib/mesh'
export { attributes } from 'lib/mesh'
export const schema='bool',local=true,detailRange=[.25,1],shader=material()
export function mesh(m,lod){build(m,g=>{
 const lance=false,rich=lod<2&&detail>.55;
 const steel=()=>g.color(.54,.044,229),brass=()=>g.color(.78,.128,78),black=()=>g.color(.25,.038,252);
 g.metalness(.58);g.roughness(.44);steel();
 g.hull([[-.16,.09,-.37],[.16,.09,-.37],[0,-.18,-.47],[-.23,.14,.31],[.23,.14,.31],[-.18,-.2,.41],[.18,-.2,.41],[0,.19,-.17]]);
 brass();g.hull([[0,.14,-.5],[0,-.21,-.49],[-.26,.1,-.29],[.26,.1,-.29],[-.17,-.22,-.29],[.17,-.22,-.29],[0,.24,-.3]]);
 for(const s of [-1,1]){g.save();g.scale(s,1,1);black();g.box([.14,-.09,-.23],[.31,.12,.24],.018);
 steel();g.hull([[.18,.11,.08],[.46,.02,.29],[.49,.03,.42],[.22,.14,.35],[.25,-.15,.41],[.43,-.07,.38]]);
 brass();g.box([.25,.11,-.22],[.32,.15,.23],.008);
 for(let j=0;j<(lance?2:3);j++){let z=-.18+j*(lance?.19:.16);steel();g.box([.22,-.1,z],[.36,.13,z+.08],.009);black();g.cylinder([.34,.04,z+.04],[.45,.04,z+.04],.042,.032,7);if(rich){brass();g.box([.26,.13,z],[.32,.18,z+.026],.004)}}
 black();g.cylinder([.15,0,.29],[.15,0,.47],.155,.122,12);g.save();g.emissive(.85,.14,205,5);g.cylinder([.15,0,.47],[.15,0,.49],.091,.07,10);g.restore();g.restore()}
 steel();g.box([-.145,.08,.12],[.145,.33,.27],.024);brass();g.box([-.21,.3,.135],[.21,.37,.215],.014);g.cylinder([0,.34,.18],[0,.5,.18],.048,.005,7);
 black();g.cylinder([0,.07,-.24],[0,.07,-.49],.078,.055,12); brass();g.torus([0,.07,-.48],[0,0,1],.055,.011,12);
 if(lance){black();g.cylinder([0,.14,-.09],[0,.31,-.09],.174,.124,10);brass();g.cylinder([0,.265,-.1],[0,.265,-.44],.07,.042,10);if(rich)g.torus([0,.265,-.38],[0,0,1],.064,.016,10)}
 if(rich){g.emissive(.86,.14,72,3);for(let i=-3;i<=3;i++)g.box([i*.05-.015,.32,.126],[i*.05+.015,.35,.14])}
})}
