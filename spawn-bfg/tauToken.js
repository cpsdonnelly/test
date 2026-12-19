// Each counter has a legible plan at tabletop distance. -Z is the nose.
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='u8',shader=material()
export function mesh(m,lod,t){
 const k=t.tauToken, armed=k===2, fighter=k===3
 build(m,g=>{
  const slate=()=>g.color(.32,.04,245), ivory=()=>g.color(.92,.028,87)
  const stripe=()=>g.color(...(fighter?[.66,.21,32]:armed?[.79,.156,70]:[.76,.13,185]))
  const plasma=()=>{g.color(.88,.12,185);g.emissive(.82,.14,188,2)}
  const line=(a,b,r)=>g.cylinder(a,b,r,r,12)
  const lens=(p,r)=>g.sphere(p,r,lod?10:18)
  const ring=(r,y,tube)=>g.torus([0,y,0],[0,1,0],r,tube,40)
  if(k===4){
   plasma();ring(.435,0,.016);ring(.298,0,.009)
   for(const s of [-1,1]){
    line([0,0,-.35],[.23*s,0,.13],.021);line([.23*s,0,.13],[0,0,.025],.021)
    line([.36*s,0,0],[.49*s,0,0],.023)
   }
   return
  }
  slate();g.cylinder([0,-.34,0],[0,-.27,0],.46,.447,40)
  stripe();ring(.425,-.266,.017)
  ivory();line([-.065,-.238,-.36],[0,-.238,-.45],.014);line([0,-.238,-.45],[.065,-.238,-.36],.014)
  slate();line([0,-.27,0],[0,.05,0],.035)
  const sweep=fighter?.42:armed?.29:.22
  for(const s of [-1,1]){
   slate();g.hull([[0,.05,-.22],[s*sweep,.05,fighter?.06:-.095],[s*sweep,.04,.22],[0,.05,.18],[s*.14,-.05,.02],[s*.16,.15,.07]])
   ivory();lens([s*.18,.087,.03],[fighter?.18:.105,.075,fighter?.134:.199])
   const x=s*(fighter?.31:.19)
   slate();line([x,.09,-.035],[x,.09,.285],.076)
   stripe();line([x,.09,.048],[x,.09,.195],.079)
   ivory();line([x,.09,.207],[x,.09,.24],.078)
   g.save();plasma();line([x,.09,.282],[x,.09,.309],.052);g.restore()
   if(fighter){slate();line([s*.19,.065,.04],[s*.19,.065,-.25],.022)}
  }
  ivory();lens([0,.115,-.014],[fighter?.118:.167,.157,fighter?.36:.31])
  stripe();lens([0,.19,.065],[.094,.103,.195])
  slate();lens([0,.195,-.155],[.107,.093,.128])
  g.save();plasma();lens([0,.216,-.19],[.088,.073,.094]);g.restore()
  if(armed){slate();for(const x of [-.029,.029])line([x,.055,-.19],[x,.055,-.429],.022)
   plasma();line([0,.055,-.31],[0,.055,-.43],.009)}
 })
}
