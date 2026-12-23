// XR 12. Smooth mantas for Kor'or'vesh, segmented lifters for Kor'vattra.
import {build,material} from 'lib/mesh'
export const shader=material(),detailRange=[.25,1]
export function yard(m,lod,id,fit=''){build(m,g=>{
 const dive=fit==='mantisDive',volley=fit==='marauderVolley',special=dive||volley||fit==='revivalEnvoy'
 const phase=fit==='PhaseII'?2:fit==='PhaseIII'?3:0
 const revival=fit==='Revival'
 const bor=id==='explorer4'&&fit==='Bor'
 const C=id==='custodian',P=id==='protector',E=id==='emissary',W=id==='warden5',A=id==='castellan',X=id==='explorer4',H=id==='hero4',T=id==='trader62',D=id==='defender62',M=id==='messenger4',O=id==='orca4',mer=X||H||T||D||M||O,small=A||W||M||O||D
 const white=fit==='Courier'||id==='orbitalPort'
 const gold=white?[.88,.024,245]:[.73,.143,70],ivory=white?[.985,.004,230]:[.91,.026,87],rust=white?[.71,.034,243]:[.54,.145,35],night=[.235,.03,250],tin=[.51,.052,226],cyan=[.79,.128,211],jade=white?[.77,.032,244]:[.55,.092,181],shell=white?ivory:mer?gold:ivory,accent=mer?ivory:gold
 g.roughness(.38);g.metalness(.21);g.smooth(.7)
 function b(c,x,y,z,w,h,d,r=.008){g.color(...c);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],r)}
 function egg(c,x,y,z,w,h,d){g.color(...c);g.sphere([x,y,z],[w,h,d],lod?10:16)}
 function pipe(c,x,y,z,r,d,t=r){g.color(...c);g.cylinder([x,y,z],[x,y,z+d],r,t,lod?8:12)}
 function disc(c,x,y,z,r,h,t=r){g.color(...c);g.cylinder([x,y,z],[x,y+h,z],r,t,lod?10:18)}
 function lit(fn){g.save();g.emissive(...cyan,1.65);fn();g.restore()}
 const sides=[-1,1]
 if(fit==='Caravan'){
  egg(tin,0,0,0,.37,.153,.37);disc(ivory,0,.065,0,.271,.124,.19);egg(jade,0,.19,0,.16,.132,.16);lit(()=>disc(cyan,0,-.17,0,.12,.027))
  for(let i=0;i<10;i++){g.save();g.rotate(0,i*Math.PI/5,0);egg(i%2?jade:ivory,0,.012,-.345,.091,.119,.128);rail(0,.139,-.29,1);g.restore()}return
 }
 if(fit==='Commerce'){
  const big=id==='strong499',mid=id==='bast499';b(night,0,0,0,.41,.29,.87,.06);b(tin,0,.1,.06,.29,.23,.53,.04);b(rust,0,.22,.18,.18,.12,.19,.02)
  for(const s of sides){drive(s*.134,.414,.073);b(gold,s*.165,0,-.342,.297,.347,.211,.044);b(tin,s*.284,0,.066,.252,.21,.552,.033);for(let i=0;i<(big?6:3);i++){const z=-.146+i*(big?.083:.154);b(rust,s*.397,.023,z,.115,.152,.071);b(night,s*.453,.039,z,.041,.081,.051)}if(mid||big){g.save();g.translate(s*.29,.126,.11);g.rotate(0,-s*Math.PI/2,0);rail(0,.04,0,big?3:2);g.restore();deck(s*.28,.16,-.113,.169)}}
  if(!mid)lit(()=>pipe(cyan,0,.033,-.466,.049,.06));for(let i=0;i<(big?6:4);i++)pipe(night,(i-(big?2.5:1.5))*.048,.18,-.265,.019,.111);return
 }
 if(fit==='City'){
  disc(tin,0,-.21,0,.18,.19,.34);disc(night,0,-.02,0,.36,.076);disc(ivory,0,.056,0,.354,.066,.275);disc(jade,0,.122,0,.18,.233,.065);lit(()=>disc(cyan,0,.355,0,.066,.028))
  const port=id==='orbitalPort'
  if(port){
   disc(night,0,.222,0,.157,.047,.166);lit(()=>disc(cyan,0,.254,0,.168,.009));disc(gold,0,.265,0,.167,.023,.124)
   for(const x of sides){b(ivory,x*.092,.347,0,.028,.203,.036);lit(()=>egg(cyan,x*.092,.454,0,.014,.014,.014))}
  }
  for(let i=0;i<4;i++){
   g.save();g.rotate(0,i*Math.PI/2,0)
   if(!port||i%2===0)deck(0,0,-.369,.197)
   else{
    b(jade,0,0,-.344,.263,.16,.169,.033);b(gold,0,0,-.423,.238,.124,.035,.014)
    for(const x of [-.074,0,.074]){
     pipe(tin,x,0,-.473,.034,.058);pipe(night,x,0,-.48,.026,.013)
     lit(()=>pipe(cyan,x,0,-.483,.013,.005))
    }
   }
   g.rotate(0,Math.PI/4,0);egg(gold,0,.009,-.318,.129,.084,.146);rail(0,.132,-.3,3);if(i%2===0)hook(0,-.192);g.restore()
  }return
 }
 if(fit==='Rig'){
  disc(night,0,-.18,0,.22,.26,.18);disc(jade,0,.08,0,.197,.14,.125);egg(ivory,0,.22,0,.124,.083,.124)
  for(let i=0;i<4;i++){g.save();g.rotate(0,i*Math.PI/2,0);b(tin,0,-.03,-.268,.109,.108,.3,.024);egg(jade,0,.023,-.335,.099,.083,.122);hook(0,-.331);lit(()=>b(cyan,0,.124,-.331,.068,.02,.103));g.restore()}return
 }
 if(id==='kroot2530'){
  egg(tin,0,0,0,.397,.414,.397);for(const side of sides){disc(night,0,side*.327-.055,0,.254,.11);disc(gold,0,side*.38-.022,0,.22,.044);disc(rust,0,side*.428-.045,0,.156,.09);disc(night,0,side*.461-.028,0,.081,.056)}
  for(let i=0;i<12;i++){g.save();g.rotate(0,i*Math.PI/6,0);b(night,0,0,-.402,.19,.18,.11,.02);pipe(gold,0,0,-.487,.052,.057,.067);pipe(night,0,0,-.491,.033,.009);for(const s of sides){g.save();g.rotate(s*.56,0,0);b(i%3?jade:gold,0,0,-.386,.149,.246,.075,.022);b(ivory,0,0,-.423,.035,.158,.015);g.restore()}g.restore()}return
 }
 // Cross sections: half span, leading edge, trailing edge, thickness. Raised armour over a recessed waist.
 const ribs=C?[[.08,-.38,.38,.19],[.23,-.34,.32,.18],[.39,-.25,.27,.14],[.49,-.11,.23,.065]]:P?[[.09,-.32,.31,.155],[.24,-.21,.23,.145],[.42,-.045,.33,.097],[.492,.094,.367,.05]]:E?[[.07,-.26,.31,.14],[.22,-.15,.22,.12],[.38,-.235,.16,.088],[.49,-.3,-.022,.04]]:W?[[.06,-.24,.23,.14],[.31,-.1,.34,.104],[.48,.14,.389,.045]]:A?[[.085,-.18,.27,.16],[.32,-.29,.2,.12],[.48,-.38,.015,.046]]:X?[[.08,-.32,.366,.16],[.31,-.26,.35,.17],[.47,-.18,.31,.115]]:H?[[.08,-.3,.31,.158],[.26,-.354,.27,.175],[.46,-.19,.17,.08]]:T?[[.07,-.24,.27,.15],[.27,-.134,.31,.18],[.471,-.082,.265,.107]]:M?[[.11,-.19,.26,.127],[.444,.05,.271,.08]]:D?[[.09,-.314,.21,.16],[.467,-.239,.122,.119]]:[[.086,-.291,.22,.14],[.434,-.035,.34,.12]]
 for(const s of sides){
  for(let i=1;i<ribs.length;i++){
   for(const layer of [0,1]){
    const points=[];for(const [x,a,f,h] of ribs.slice(i-1,i+1))for(const y of [-1,1])for(const k of [0,1]){
     const inset=layer?(y===1?.045:.014):0;points.push([s*(x+(x===ribs[i][0]?.002:0)),h*(layer?(y===1?1:.42):y*.67),k?f-inset:a+inset])}
    g.color(...(layer?(i===ribs.length-1?accent:shell):night));g.hull(points)
   }
  }
 }
 function drive(x,z,r){pipe(night,x,0,z-.132,r*.78,.14,r);pipe(tin,x,0,z,r*1.045,.032);pipe(night,x,0,z+.03,r*.85,.011);lit(()=>pipe(cyan,x,0,z+.04,r*.67,.012,r*.59))}
 function rail(x,y,z,n){disc(night,x,y-.074,z,.08,.1);disc(accent,x,y+.02,z,.076,.043,.057);for(let j=0;j<n;j++){
  const a=x+(j-(n-1)/2)*.047;b(tin,a,y+.035,z-.089,.034,.055,.175);b(night,a,y+.042,z-.133,.015,.048,.109,.002)
 }}
 function ion(x,y,z){disc(tin,x,y-.095,z,.085,.123);disc(shell,x,y+.026,z,.083,.055,.05);pipe(night,x,y+.032,z-.162,.048,.154,.055);pipe(gold,x,y+.032,z-.168,.049,.032);lit(()=>pipe(cyan,x,y+.032,z-.175,.032,.011))}
 function hook(x,z){b(night,x,.166,z,.101,.119,.12,.021);for(const s of sides)b(accent,x+s*.038,.235,z,.029,.083,.125);b(jade,x,.22,z,.049,.023,.064)}
 function deck(x,y,z,w,side){g.save();g.translate(x,y,z);if(side)g.rotate(0,-side*Math.PI/2,0);b(tin,0,0,.015,w,.172,.158,.014);b(night,0,.004,-.066,w*.87,.111,.021);b(accent,0,-.062,-.079,w,.024,.088);if(fit.includes('Mine')){for(const s of sides)egg(rust,s*w*.202,0,-.067,.033,.04,.038)}else lit(()=>b(cyan,0,-.041,-.081,w*.73,.009,.012,.002));g.restore()}
 if(fit==='Security'){disc(night,0,-.13,0,.35,.18,.39);disc(gold,0,.05,0,.38,.06,.32);disc(tin,0,.11,0,.215,.09,.15);ion(0,.25,0);for(let i=0;i<4;i++){g.save();g.rotate(0,Math.PI*i/2,0);egg(ivory,0,.014,-.312,.107,.102,.137);rail(0,.108,-.29,1);lit(()=>b(cyan,0,-.016,-.448,.102,.018,.012));g.restore()}return}
 if(fit==='Dhow'){egg(jade,0,0,0,.128,.122,.43);drive(0,.424,.075);for(const s of sides){egg(tin,s*.195,0,.03,.202,.061,.264);egg(ivory,s*.296,.04,-.057,.092,.094,.364);g.save();g.translate(s*.321,.027,-.04);g.rotate(0,-s*Math.PI/2,0);rail(0,.083,0,3);g.restore();drive(s*.30,.312,.065)}return}
 if(fit==='Courier'){egg(night,0,0,0,.153,.154,.445);egg(gold,0,.046,-.21,.145,.144,.257);drive(0,.418,.112);for(const s of sides){b(tin,s*.205,0,0,.38,.115,.38,.036);for(const z of [-.22,.02,.26]){b(gold,s*.284,.031,z,.221,.208,.205,.036);b(ivory,s*.284,.14,z,.162,.025,.041)}drive(.282*s,.355,.079)}rail(0,.196,-.19,1);return}
 const span=small?.171:X?.205:E?.145:.177
 egg(night,0,-.018,-.01,span,.21,.455);egg(shell,0,.066,-.052,span*.969,.172,.413)
 drive(0,.437,small?.127:.139)
 for(const s of sides){
  const x=s*(X?.323:H?.268:T?.302:C?.286:M?.307:O?.334:.26),z=X?.395:H?.362:T?.377:C?.35:P?.321:E?.22:W?.337:A?.251:O?.367:M?.293:.215
  egg(mer?tin:gold,x,.003,z-.133,.099,.139,.167);drive(x,z,.084)
  if(mer&&!small){for(let j=0;j<(X?4:2);j++)b(j%2?ivory:shell,x,bor?.139:.131,-.076+j*.082,.145,.106,.078,.018)}
  if(C||X||H){const count=revival?(X?3:2):X?(bor?2:4):C?3:1;for(let j=0;j<count;j++)deck((bor?.435:.419)*s,-.049,(j-(count-1)*.5)*.103,.097,s)}
  if(C||E&&!volley||P||T)rail(s*(P?.274:E?.344:.301),C?.204:.153,C?-.212:E?-.184:P?-.085:-.03,C?(revival?4:3):E||phase?2:1)
  if(H&&fit.includes('Rails'))rail(.26*s,.18,-.294,3)
  else if(C||P||H||((T||E)&&fit.includes('Ion')))ion(s*(C?.405:P?.409:H?.26:E?.207:.425),C?.141:H?.18:E?.241:.116,H?-.294:C?-.144:P?.093:E?-.132:.05)
  if(volley){const x=.342*s;b(tin,x,.104,-.198,.165,.124,.21,.021);for(const d of [-1,1]){pipe(gold,x+d*.035,.105,-.326,.032,.05);pipe(night,x+d*.035,.105,-.329,.022,.012)}}
  else if(dive){for(let j=0;j<3;j++){pipe(j===1?jade:night,.221*s,.125,.065+j*.046,.068,.042);lit(()=>pipe(cyan,.221*s,.125,.102+j*.046,.069,.007))}}
  else if(E&&fit==='Trap')deck(.393*s,-.068,.023,.153,s)
  else if(!special&&(E||T)&&!fit.includes('Ion'))hook(.229*s,E?.052:.122)
  if(C||X)hook(.189*s,.155)
  if((W&&!revival)||P&&!phase)b(tin,.098*s,.042,-.364,.051,.072,.254)
 }
 if(C||X)hook(0,.264)
 if(E&&fit==='Trap')rail(0,.235,-.286,4)
 if(revival&&X){
  // Separate prow banks and elevated dorsal battery above the launch spine.
  for(const s of sides){rail(.106*s,.17,-.293,4);rail(.107*s,.27,-.11,3)}
 }else if(A||D||mer)rail(0,.243,-.283,D||X||A&&fit==='Trap'?3:H||A||O?2:1)
 if(W){if(revival){for(const s of sides)ion(.095*s,.226,-.208)}else ion(0,.244,-.208)}
 if(O)ion(0,-.165,-.305)
 if(special){if(!dive)rail(0,.234,-.293,2);deck(0,.186,.267,.164,0);b(dive?jade:volley?rust:ivory,0,.28,.265,.151,.022,.102,.009)}else if(phase){
  for(const s of sides)rail(.104*s,.193,-.292,phase===2?3:2)
  const decks=phase===2?2:1
  for(let i=0;i<decks;i++){const x=(i-(decks-1)*.5)*.157;deck(x,.189,.269,.145,0);b(phase===2?jade:rust,x,.284,.268,.11,.02,.11,.006)}
 }else if((E&&fit!=='Trap'&&!fit.includes('Grav'))||P){for(let j=0;j<(P?1:2);j++)deck(P?0:(j-.5)*.129,-.068,-.396,P?.174:.127,0)}
 const n=C||bor?8:P?(phase===3?4:5):H?6:A?2:D?1:E&&(special||fit==='Trap'||fit.includes('Grav'))?3:0
 if(n){const count=n>=6?n/2:n,yy=P&&!phase?.099:-.012;b(tin,0,yy,-.384,.057*count+.046,n>=6?.189:.111,.155,.018);for(let i=0;i<n;i++){const x=(i%count-(count-1)*.5)*.057,y=yy+(n>=6?(i<count?-.046:.046):0);pipe(gold,x,y,-.481,.026,.032);pipe(night,x,y,-.484,.018,.011)}}
 // Tiered command cupola, inset glass wrap and coloured sept badge.
 const f=small?.108:.065
 disc(night,0,.157,f,.15,.092,.137);disc(accent,0,.245,f,.145,.049,.134);disc(night,0,.29,f,.125,.055,.114);lit(()=>disc(cyan,0,.302,f,.127,.015,.124));disc(shell,0,.341,f,.137,.046,.105);disc(rust,0,.384,f,.064,.01);disc(ivory,0,.392,f,.034,.007)
 if(M||C){disc(tin,0,.39,f,.034,.076);disc(night,0,.447,f,.128,.032,.15);disc(jade,0,.476,f,.132,.013)}
 for(const s of sides){
  // Ringed vent housings, squadron stripe and raised, inset arrow panels.
  for(let j=0;j<3;j++)b(night,.073*s,.206-j*.013,.209+.029*j,.079,.048,.016,.004)
  b(rust,.102*s,.164,-.136,.027,.104,.13)
  if(!small){
   b(tin,.19*s,.153,-.024,.066,.061,.113,.016);b(accent,.19*s,.188,-.026,.041,.024,.075)
   if(X||C||H){const count=revival?(X?3:2):X?(bor?2:4):C?3:1;for(let j=0;j<count;j++){const z=(j-(count-1)*.5)*.103;b(tin,(bor?.462:.446)*s,.059,z,.084,.07,.094);b(gold,(bor?.485:.469)*s,.098,z,.019,.012,.066,.003)}}
  }
  if(!lod)egg(accent,s*.06,-.15,.02,.046,.112,.27)}
})}
