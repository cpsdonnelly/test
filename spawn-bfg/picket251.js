// XR Navy 01:61–66. Prow, deck & sensor refit differentiated for tactical zoom.
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const shader=material(),detailRange=[.25,1]
export function escort251(m,lod,k){build(m,g=>{
 const steel=[.52,.04,240],blue=[.33,.05,248],ivory=[.82,.026,92],trim=[.77,.122,78],ink=[.21,.018,247],red=[.48,.133,26]
 const lc=['defiant','endurance','siluria','endeavour','mendeavour','mendurance','mdefiant'].includes(k.replace('Step','')),step=k.endsWith('Step');if(step)k=k.slice(0,-4)
 const n=lc?(step||k==='siluria'?0:2):({cobra:2,scope:2,viper:3,falchion:1})[k]||0,light=!lc&&n>=2
 const plate=(c,x,y,z,w,h,d,r=.015)=>{g.color(...c);g.box([x-w*.5,y-h*.5,z-d*.5],[x+w*.5,y+h*.5,z+d*.5],r)}
 const nose=(c,x,y,z,r,l)=>{g.color(...c);g.cylinder([x,y,z],[x,y,z+l],r,r,10)}
 g.metalness(.35);g.roughness(.45)
 plate(blue,0,-.043,.026,light?.4:.51,.388,.74,.062);plate(ivory,0,.117,.033,light?.42:.56,.092,.66,.024)
 for(let side of [-1,1]){
  g.color(...red);let q=[];for(let h of [-.216,.15])for(let [x,z] of [[0,-.453],[.13,-.424],[.31,-.333],[.32,-.218],[0,-.218]])q.push([side*x,h,z+h*.1]);g.hull(q)
  plate(trim,.146*side,-.027,-.245,.35,.39,.025,.006)
  plate(steel,side*.247,0,.129,.136,.29,light?.32:.46,.032)
  plate(trim,side*.26,.153,.13,.09,.024,.21,.005)
  nose(steel,.14*side,-.041,.308,.134,.148);nose(trim,.14*side,-.041,.454,.145,.024);nose(ink,.14*side,-.041,.478,.116,.008)
  g.save();g.emissive(.78,.112,205,2);nose(ivory,.14*side,-.041,.487,.079,.006);g.restore()
 }
 if(lc){
  plate(['defiant','endurance','siluria','endeavour'].includes(k)?blue:red,0,.182,.022,.276,.061,.434)
  for(let side of [-1,1]){
   if(k==='defiant'||k==='mdefiant'){
    plate(blue,.328*side,-.016,.015,.18,.224,.347);plate(ink,.423*side,-.018,.015,.018,.148,.289);plate(ivory,.363*side,.11,.015,.193,.032,.328);plate(trim,.42*side,-.093,.015,.052,.035,.307)
   }else for(let i=0;i<(['endurance','mendurance'].includes(k)?2:5);i++){
    const z=['endurance','mendurance'].includes(k)?(i? .092:-.12):-.16+.078*i
    plate(steel,.315*side,.003,z,.093,.223,['endurance','mendurance'].includes(k)?.151:.069,.009)
    g.color(...ivory);g.cylinder([side*.338,0,z],[side*(['endurance','mendurance'].includes(k)?.482:.4),0,z],['endurance','mendurance'].includes(k)?.063:.026,['endurance','mendurance'].includes(k)?.041:.022,9)
   }
  }
  if(k==='siluria'){plate(steel,0,.197,.334,.176,.1,.22);nose(blue,0,-.103,.338,.071,.175);nose(trim,0,-.103,.51,.069,.015)}
  if(step){plate(blue,0,.277,.037,.17,.147,.118);nose(trim,0,.328,-.097,.025,.113)}
 }
 if(n)for(let j=0;j<n;j++){const x=(j-(n-1)/2)*.138;nose(steel,x,-.128,-.468,.068,.122);nose(ink,x,-.128,-.47,.046,.013)}
 if(k==='firestorm')nose(ivory,0,.006,-.548,.047,.189)
 if(k==='nhavoc')for(let side of [-1,1])nose(steel,side*.095,.013,-.492,.042,.121)
 if(!['viper','scope'].includes(k)){
  for(const j of k==='sword'?[0,1]:[0]){const y=(lc?.201:.16)+j*.127,z=-.138+.167*j;plate(blue,0,y+.018,z,.225,.087+j*.13,.145,.024);plate(steel,0,y+.077,z,.201,.078,.129);for(let x of k==='cobra'?[0]:[-.049,.049])nose(ivory,x,y+.08,z-.172,.023,.136)}
 }
 if(k==='scope'){g.color(...trim);g.torus([0,.276,-.053],[0,0,1],.125,.025,14);plate(steel,0,.231,-.053,.036,.222,.044)}
 plate(blue,0,.224,.227,.266,.163,.184,.025);plate(trim,0,.311,.227,.344,.038,.128,.008);plate(ivory,0,.35,.227,.3,.051,.133);g.color(...steel);g.cylinder([0,.375,.244],[0,.506,.244],.034,.005,8)
})}
