import {patrol1373} from './patrol1373.js'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const shader=material(),detailRange=[.25,1]
// Navy 01:52–55 and Mechanicus 02 light hulls. Fore is -z.
export function escort251(m,lod,k){
 if(['cobra','scope','viper','sword','nhavoc','falchion','firestorm'].includes(k))return patrol1373(m,lod,k)
 const step=k.endsWith('Step'),forge=k.startsWith('m'),bay=k.includes('defiant'),lance=k.includes('endurance'),fast=k==='siluria',fine=lod<2
 build(m,g=>{
 const lead=[.32,.037,245],steel=[.55,.044,237],bone=[.852,.034,89],gold=[.774,.127,77],red=[.51,.155,26],black=[.175,.018,253],ceramic=forge?red:[.677,.036,225],dark=forge?[.327,.091,27]:lead,light=[.93,.07,187]
 function block(c,x,y,z,w,h,d,b=.007){g.color(...c);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
 function pipe(c,x,y,z,end,r,q=r){g.color(...c);g.cylinder([x,y,z],[x,y,end],r,q,fine?12:8)}
 function lit(x,y,z,w,h,d){g.save();g.emissive(.82,.13,192,1.6);block(light,x,y,z,w,h,d,.001);g.restore()}
 g.metalness(.37);g.roughness(.47)
 block(lead,0,-.043,.013,.49,.377,.782,.059);block(steel,0,-.217,.005,.316,.163,.615,.031);block(gold,0,-.291,-.013,.083,.041,.482)
 block(ceramic,0,.135,-.034,.531,.09,.543,.017);block(dark,0,.185,-.03,.266,.049,.459)
 // Bow shoes sweep back from a narrow central beak into the shoulder armour.
 function shoe(c,a,b,w){let p=[];for(const y of [a,b])for(const s of [-1,1])for(const [x,z] of [[.115,-.458],[.198,-.441],[.307,-.395],[.382,-.335],[.401,-.278],[.368,-.234]])p.push([s*x*w*(1+.31*y),y,z+y*.094]);g.color(...c);g.hull(p)}
 shoe(gold,-.334,-.288,.94);shoe(dark,-.29,-.195,.966);shoe(fast?ceramic:red,-.197,.099,1);shoe(gold,.096,.128,1.02);shoe(bone,.126,.151,1);shoe(forge?black:red,.149,.18,.94)
 block(gold,0,.184,-.345,.043,.027,.174);block(bone,0,.192,-.36,.204,.022,.031)
 if(step||fast)block(gold,0,-.061,-.457,.051,.455,.065,.016)
 else for(const s of [-1,1]){pipe(lead,.086*s,-.081,-.404,-.478,.084);pipe(gold,.086*s,-.081,-.477,-.491,.073);pipe(black,.086*s,-.081,-.49,-.495,.052)}
 for(const s of [-1,1]){
  // Armour slopes away from the lateral firing plane.
  block(black,.272*s,-.045,-.041,.085,.249,.399);block(gold,.293*s,.092,-.04,.137,.025,.414);block(steel,.278*s,-.189,-.041,.143,.051,.417,.011)
  if(bay){
   block(dark,s*.339,.111,-.044,.215,.088,.38,.014);block(ceramic,s*.344,.153,-.044,.196,.035,.365)
   block(steel,s*.359,-.151,-.044,.244,.043,.38);block(gold,s*.477,-.15,-.044,.023,.041,.374)
   for(const t of [-1,1]){block(ceramic,s*.362,-.025,-.044+t*.174,.207,.226,.037);lit(s*.426,-.125,-.044+t*.125,.103,.009,.013)}
   lit(s*.439,.068,-.044,.024,.013,.27);block(bone,s*.356,.174,-.044,.127,.011,.016)
  }else if(lance){
   for(const z of [-.14,.059]){
    block(steel,.306*s,-.032,z,.137,.211,.177,.026);block(ceramic,.317*s,.08,z,.15,.058,.155,.012)
    g.color(...gold);g.cylinder([.362*s,-.024,z],[.397*s,-.024,z],.081,.071,12)
    g.color(...bone);g.cylinder([.394*s,-.024,z],[.481*s,-.024,z],.05,.035,12)
    g.color(...black);g.cylinder([.478*s,-.024,z],[.487*s,-.024,z],.024,.024,10)
   }
  }else{
   for(let j=0;j<6;j++){
    let z=-.206+j*.066;block(ceramic,s*.329,.067,z,.102,.081,.058);block(steel,s*.32,-.054,z-.029,.054,.175,.011,.002)
    for(const y of [-.092,-.015]){g.color(...steel);g.cylinder([.302*s,y,z],[.422*s,y,z],.024,.022,8);if(fine){g.color(...gold);g.cylinder([.408*s,y,z],[.43*s,y,z],.026,.026,8)}}
   }
  }
  // Engine housings start aft of the final port.
  const x=s*(fast?.196:.168),r=fast?.17:.144
  block(dark,x,-.018,.287,2*r,.353,.252,.033);block(ceramic,x,.158,.29,1.87*r,.08,.228,.018)
  pipe(steel,x,-.031,.333,.455,r*.97,r);pipe(gold,x,-.031,.444,.467,1.043*r);pipe(lead,x,-.031,.466,.489,r*.93,r);pipe(black,x,-.031,.488,.491,.84*r)
  g.save();g.emissive(.79,.126,199,1.8);pipe(light,x,-.031,.49,.495,r*.633);g.restore()
  if(fine)for(let j=0;j<4;j++)block(black,x,.198,.226+j*.043,.161,.012,.017,.002)
  if(forge){pipe(gold,s*.193,.167,-.226,.176,.019);for(let j=0;j<3;j++)block(bone,s*.206,.175,.16+j*.036,.063,.039,.021,.002)}
  else if(fine)for(let j=0;j<3;j++)block(steel,s*.178,.161,-.124+j*.083,.07,.068,.041)
 }
 // Twin forward battery with a clear sweep. Optional plain single lance stands one deck above.
 block(lead,0,.226,-.205,.243,.083,.137,.014);block(gold,0,.264,-.205,.26,.018,.131);block(steel,0,.304,-.21,.232,.078,.125,.018)
 for(const s of [-1,1])pipe(bone,s*.054,.305,-.244,-.371,.027,.023)
 if(step){block(dark,0,.28,.018,.186,.166,.132,.018);block(steel,0,.384,.018,.202,.078,.133,.019);pipe(gold,0,.394,-.035,-.085,.048,.037);pipe(bone,0,.394,-.084,-.144,.028,.022)}
 else{block(ceramic,0,.212,.012,.145,.038,.212);block(gold,0,.232,.012,.035,.013,.187)}
 block(dark,0,.241,.213,.281,.153,.161,.019);block(steel,0,.311,.222,.226,.079,.135);block(gold,0,.35,.213,.392,.026,.123);block(black,0,.377,.208,.343,.036,.102);lit(0,.377,.156,.295,.013,.009);block(forge?red:bone,0,.413,.212,.365,.04,.127)
 for(let i=-1;i<=1;i++){g.color(...gold);g.cylinder([i*.115,.427,.214],[i*.115,i?.466:.499,.214],.019,.006,8)}
 if(fast){pipe(steel,0,-.198,.258,.463,.086);pipe(gold,0,-.198,.458,.488,.083);pipe(black,0,-.198,.487,.491,.06)}
 })
}
