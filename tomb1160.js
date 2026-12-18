import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material()
export function mesh(m){build(m,g=>{g.metalness(.64);g.roughness(.32);g.color(.27,.035,170);g.box([-.5,-.48,-.28],[.5,-.19,.28],.03);for(let i=-3;i<=3;i++){const x=i*.137,h=i===0?.48:.21;g.color(.42,.06,160);g.hull([[x-.066,-.19,-.23],[x+.066,-.19,-.23],[x-.066,-.19,.23],[x+.066,-.19,.23],[x-.04,h,-.09],[x+.04,h,-.09],[x-.04,h,.09],[x+.04,h,.09]]);g.color(.75,.16,145);g.emissive(.8,.2,145,2);g.box([x-.028,h,-.07],[x+.028,h+.02,.07],.004);g.emissive(0,0,0,0)} })}
