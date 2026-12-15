// Ork yards. XR 11:132–161. -Z prow. Kit flags follow fittings253.
import {build} from 'lib/mesh'
export function forge2534(m,lod,k,fit='',kit=0){build(m,g=>{
 const D=[.235,.024,250],I=[.45,.029,244],S=[.71,.022,230],R=[.55,.185,29],Y=[.81,.155,83],B=[.9,.04,89],O=[.8,.19,49],C=[.84,.16,185],sides=[-1,1]
 const lite=k==='basha',kill=k==='killkroozer',terror=k==='terrorship',gor=k==='gorbag',zap=k==='slamblasta',hammer=k==='hammer74',death=k==='dethdeala',krool=k==='kroolboy',boost=death||krool,bb=boost||zap||gor,deck=bb||hammer
 const gold=hammer||gor||lite||k==='brute'||k==='ravager',paint=gold?Y:R,trim=gold?R:Y
 const color=c=>{g.color(...c);g.emissive(...c,c===C?2.6:c===O?1.75:0)}
 const box=(c,x,y,z,w,h,d,b=0)=>{color(c);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
 const tube=(c,a,b,r,t=r,n=8)=>{color(c);g.cylinder(a,b,r,t,n)}
 const pipe=(c,x,y,z,d,r,t=r,n=10)=>tube(c,[x,y,z],[x,y,z+d],r,t,n)
 const up=(c,x,y,z,d,r,t=r)=>tube(c,[x,y,z],[x,y+d,z],r,t)
 const at=(x,y,z,a,f)=>{g.save();g.translate(x,y,z);g.rotate(0,a,0);f();g.restore()}
 g.metalness(.34);g.roughness(.5)
 function checks(x,y,z,w,n){box(D,x,y,z,w,.012,.032);for(let i=0;i<n;i+=2)box(B,x+w*((i+.5)/n-.5),y+.007,z,w/n,.005,.031)}
 function motor(x,y,r,z=.496){
  pipe(I,x,y,.286,z-.3,r*.95,r,12);pipe(D,x,y,z-.077,.042,r*1.03);pipe(Y,x,y,z-.038,.018,r*1.08);pipe(D,x,y,z-.02,.018,r);pipe(O,x,y,z-.003,.004,r*.7);pipe(B,x,y,z,.003,r*.37)
 }
 function gun(x,y,z,end,r){pipe(I,x,y,z,end-z,r*1.22,r);pipe(S,x,y,end+.048,-.036,r*1.19);pipe(D,x,y,end+.014,-.014,r*1.24);pipe([.105,.01,41],x,y,end,-.003,r*.79)}
 function coil(x,y,z,end,r){pipe(D,x,y,z,end-z,r);for(let i=1;i<=4;i++)pipe(i===3?C:Y,x,y,z+(end-z)*i/5,.019,r*1.22);pipe(S,x,y,end+.04,-.038,r,r*.68);pipe(C,x,y,end+.003,-.01,r*.54)}
 function rack(x,y,z,n,r){box(I,x,y,z,n*r*2.36+.036,2.76*r,.1,.012);for(let i=0;i<n;i++){const a=x+(i-(n-1)/2)*r*2.36;pipe(Y,a,y,z-.042,-.026,r*1.13);pipe(D,a,y,z-.067,-.006,r);pipe(R,a,y,z-.072,-.011,r*.59,r*.31)}}
 function bridge(x,y,z,w){
  box(I,x,y-.099,z,w*.72,.218,.124,.02);box(D,x,y,z,w,.105,.116,.018);box(O,x,y+.019,z-.004,w+.008,.033,.12,.008);box(paint,x,y+.061,z,w+.036,.055,.145,.016);checks(x,y+.092,z-.032,w*.85,8)
  for(let j=-1;j<=1;j++)box(D,x+j*w*.24,y+.017,z-.064,.013,.04,.01)
 }
 function stack(x,z,h){tube(D,[x,.08,z],[x,h,z+.043],.053,.043);up(S,x,h-.024,z+.04,.025,.051);up(D,x,h,z+.04,.004,.036)}
 // Sloped jaw: ivory tusks rise from a continuous lip, not unsupported fins.
 function jaw(w,tip,horns){
  const rim=[];for(const s of sides)for(const [x,z] of [[w,-.19],[w,-.323],[w*.58,tip+.022],[w*.15,tip]])for(const y of [-.243,.112])rim.push([s*x,y,z+(y+.24)*.11]);color(paint);g.hull(rim)
  for(const s of sides){
   const p=(x,y,z)=>[x*w*s,y,z];color(I);g.hull([p(.61,-.23,tip+.028),p(.95,-.225,-.278),p(.94,.07,-.302),p(.66,.053,tip+.055),p(.49,-.12,tip-.031),p(.67,-.16,tip-.021)])
   if(horns)tube(B,p(.77,-.12,tip+.079),p(1.04,.12,tip-.029),.063,.004)
   at(s*w*.48,.114,-.256,s*-.23,()=>{box(D,0,0,0,w*.7,.03,.091,.01);box(O,0,.016,-.023,w*.48,.013,.022)})
  }
  box(D,0,-.096,tip+.036,w*1.27,.166,.072,.016);box(trim,0,-.202,tip+.009,w*1.33,.072,.056,.012)
  for(let i=-2;i<=2;i++){const x=i*w*.222; tube(B,[x,-.175,tip-.009],[x,-.08+.026*(i%2),tip-.036],w*.104,.002,4)}
 }
 function bay(z,x,d){box(I,x-.104,0,z,.19,.286,d,.013);box(D,x-.005,0,z,.028,.173,d*.87);box(O,x+.011,-.057,z,.009,.015,d*.73);box(Y,x-.065,.136,z,.182,.028,d*.94);box(D,x-.04,.151,z,.021,.006,d*.85);box(S,x-.055,-.104,z,.176,.024,d*.92)}
 function rocks(big){
  g.flat();color([.39,.036,53]);g.sphere([0,-.03,0],[.37,.335,.365],10)
  for(let i=0;i<15;i++)at(0,-.081+.097*Math.sin(i*5),0,i*2.4,()=>{color([.33+.048*(i%4),.027,47]);g.sphere([.04,0,.28],[.149,.18,.108],6)})
  for(let i=0;i<4;i++)at(0,0,0,i*Math.PI/2,()=>{
   if(big&&i===2){at(0,0,0,Math.PI,()=>{for(let j=-1;j<=1;j++)motor(j*.193,0,.101)});return}
   box(I,0,.02,-.296,.364,.32,.172,.025);rack(0,-.066,-.335,4,.036)
   box(R,0,.173,-.28,.359,.073,.18,.014);checks(0,.214,-.326,.288,8)
   for(const s of sides){gun(s*.121,.105,-.31,-.468,.029);if(big&&i)at(s*.211,0,0,Math.PI/2,()=>bay(0,.442,.128))}
   if(!big||!i)gun(0,.108,-.34,-.49,.057)
   if(big){up(D,0,.193,-.145,.146,.077);up(Y,0,.333,-.145,.035,.089);up(I,0,.361,-.145,.097,.082,.06);coil(0,.414,-.176,-.343,.029)}
  })
  if(big){bridge(0,.244,.005,.175);for(let i=0;i<3;i++)stack((i-1)*.11,.221,.245+i*.031)}else{bridge(0,.29,0,.264);stack(-.08,.075,.438);stack(.067,.081,.39)}
 }
 if(k==='rok87'||k==='levi96'){rocks(k==='levi96');return}
 const small=!deck&&!kill&&!terror&&!lite
 // Independent modules: keep the forward horizon and the launch strip open.
 if(kit&8){
  box(D,0,-.211,-.393,.594,.118,.104,.014)
  for(let j=-2;j<=2;j++)pipe(Y,j*.113,-.209,-.41,-.112,.058,.01,5)
 }
 if(kit&16)for(const s of sides){
  const x=s*(small?(k==='grunt'?.344:.24):.321)
  box(paint,x,-.142,.313,.145,.184,.178,.018);motor(x,-.15,.079,.487)
 }
 if(kit&32){up(D,-.054,.272,.15,.109,.102);up(Y,-.054,.378,.15,.076,.086,.06);for(const s of sides)gun(-.054+s*.034,.415,.132,.014,.019)}
 if(kit&64)for(const s of sides){
  const x=.415*s
  tube(D,[.19*s,-.176,-.186],[x,-.246,-.283],.055,.047)
  up(trim,x,-.299,-.289,.11,.067)
  for(const a of sides){const elbow=[x+a*.082,-.25,-.364];tube(I,[x,-.249,-.289],elbow,.041,.031);tube(Y,elbow,[x+a*.034,-.233,-.454],.038,.006,5)}
 }
 if(kit&128){up(I,0,-.362,-.132,.197,.082);pipe(Y,0,-.344,-.162,-.093,.071,.086);pipe(D,0,-.344,-.251,-.02,.089);pipe(C,0,-.344,-.27,-.016,.06,.036)}
 if(kit&256){box(D,0,.206,.35,.24,.094,.085,.012);for(const s of sides){up(Y,s*.086,.237,.35,.119,.037);up(C,s*.086,.348,.35,.053,.041,.026)}tube(I,[-.086,.312,.35],[.086,.312,.35],.015)}
 if(small){
  const ram=k==='brute',grunt=k==='grunt',zz=k==='zzons',ons=k==='onslaught',sav=k==='savage',rav=k==='ravager'
  box(I,0,-.024,.04,grunt?.708:.426,.38,.693,.046);box(R,0,.117,.022,.484,.087,.527,.017)
  if(grunt){for(const s of sides){box(paint,s*.197,-.034,-.044,.383,.418,.714,.044);box(Y,s*.197,-.03,-.392,.37,.442,.153,.028);box(D,s*.197,-.024,-.466,.272,.337,.031,.01);for(let j=-1;j<=1;j++)box(S,s*.197,-.024+j*.092,-.481,.253,.04,.017);checks(s*.197,.192,-.399,.31,6)}}else jaw(ram?.34:.281,ram?-.46:rav?-.371:-.402,ram||sav)
  if(rav){rack(0,.188,-.397,4,.062);box(D,0,.168,-.212,.58,.169,.288,.021);checks(0,.261,-.269,.5,8)}
  if(ons||zz){up(D,0,.135,-.116,.112,.19);up(paint,0,.228,-.116,.117,.167,.126);checks(0,.347,-.104,.19,6);if(zz)coil(0,.26,-.169,-.479,.074);else for(const x of [-.101,0,.101])gun(x,.261,-.197,x?-.415:-.482,.037)
   for(const s of sides)at(s*.121,.191,-.102,-s*.99,()=>gun(0,0,0,-.26,.037))
  }else{const y=rav?.327:.248;box(D,0,y-.065,-.091,sav?.455:.31,.218,.238,.036);for(const s of sides)gun(s*(sav?.115:.072),y,-.18,ram?-.286:sav?-.488:-.415,sav?.083:.043)}
  if(ram){box(Y,0,.139,-.345,.132,.074,.21,.016);checks(0,.18,-.352,.12,4)}
  bridge(-.034,.255,.153,grunt?.375:.295);stack(.141,.211,.409)
  for(const s of sides){
   const a=grunt?.382:.217
   box(I,s*a,.003,.066,.061,.304,.352,.013);box(D,s*(a+.03),.006,.074,.015,.205,.29)
   for(let i=0;i<4;i++)box(S,s*(a+.042),.003,-.029+.067*i,.019,.171,.028)
   if(grunt){box(I,s*.277,.18,-.049,.105,.039,.519,.013);for(let i=0;i<5;i++)up(Y,s*.277,.19,-.25+.095*i,.021,.033)}
  }
  if(grunt||sav)for(const s of sides)motor(s*.166,-.027,.158);else motor(0,-.018,.199)
  return
 }
 const tubes=fit==='tube'||fit==='double'||fit==='sideZap',sideH=!lite&&!terror&&fit!=='double',width=lite?.241:bb?.315:.278
 box(D,0,-.051,.046,2*width,.403,.695,.043);box(I,0,.121,.041,width*2+.042,.108,.68,.021);box(paint,0,.156,.045,.389,.082,.467,.014)
 jaw(lite?.279:gor?.405:boost?.378:.345,death||hammer?-.402:-.432,!lite)
 for(const s of sides){
  // Flanking standard gunz above the armoured brow.
  const x=(lite?.191:gor?.307:.246)*s
  box(I,x,.163,-.22,.119,.128,.163,.015);gun(x,.178,-.277,lite?-.393:-.43,.036)
  at(0,0,0,0,()=>{
   const n=zap?6:boost||kill?5:lite?3:4
   const span=terror||gor?.258:.428
   for(let i=0;i<n;i++){
    const z=-.203+span*(i+.5)/n,w=span/n-.006
    box(i%2?I:paint,s*(width+.012),-.034,z,.124,.325,w,.009);box(D,s*(width+.074),-.031,z,.018,.217,w*.84)
    box(S,s*(width+.034),.146,z,.079,.039,w*.57)
    const heavy=sideH&&i%2===0
    at(width*s,0,z,-s*Math.PI/2,()=>{
     if(heavy&&fit==='sideZap')coil(0,-.043,-.068,-.203,.037)
     else if(heavy)gun(0,-.034,-.065,-.18,Math.min(.046,w*.59))
     else for(const y of [-.079,.01])gun(0,y,-.068,-.131,.022)
    })
   }
  })
  if(terror||gor)for(let i=0;i<2;i++)at(0,0,0,s<0?Math.PI:0,()=>bay(s*(.105+i*.101),.46,.099))
  if(boost){box(paint,s*.311,-.019,.306,.182,.305,.211,.03);motor(s*.309,-.03,.107,.455)}
  else{box(I,s*.236,-.014,.31,.129,.303,.142,.021);for(let i=0;i<3;i++)box(D,s*.246,.14,.266+i*.041,.099,.021,.019)}
  stack(s*(boost?.289:.208),.257,s===1?.41:.343)
 }
 // Central forward ordnance, or single dual-mode kustom piece.
 box(D,0,.193,-.147,lite?.217:.34,.131,.227,.022)
 if(tubes||gor){const n=gor?5:4;box(paint,0,.167,-.291,.465,.146,.248,.024);rack(0,.191,-.408,n,.044);if(fit==='double')rack(0,.311,-.396,n,.043);else checks(0,.257,-.332,.367,8)}
 else if(zap||fit==='zap'){for(const s of sides)coil(s*.096,.229,-.092,-.486,.072)}
 else if(death||hammer){const r=death?.117:.095;gun(0,.259,-.083,-.495,r);for(let j=0;j<3;j++)pipe(j===1?D:trim,0,.259,-.173-.048*j,-.027,r*1.28);if(hammer)for(const s of sides)box(R,s*.118,.259,-.276,.039,.084,.303,.012)}
 else for(const s of sides)gun(s*(lite?.067:.099),.228,-.146,krool?-.49:lite?-.433:-.465,lite?.049:krool?.077:.065)
 if(terror){box(I,0,.204,.043,.334,.056,.175,.009);checks(0,.239,.068,.297,8);box(Y,0,.24,.012,.317,.017,.025)}else if(deck){
  // Dorsal launch strip with recessed elevator mouths and lit guide rails.
  box(I,0,.231,.057,.358,.099,.175,.012);box(D,0,.278,.055,.32,.019,.141)
  for(const s of sides){box(Y,s*.149,.291,.054,.019,.014,.132);box(O,s*.073,.289,.055,.086,.008,.023);box(S,s*.071,.291,.101,.094,.008,.018)}
 }else for(let i=0;i<4;i++)box(i===0?trim:I,0,.21,-.013+.039*i,.272,.031,.024)
 bridge(lite?-.041:0,bb?.338:.308,.213,bb?.422:lite?.253:.348)
 if(bb)for(const s of sides)up(B,.14*s,.412,.244,.083,.026,.004)
 if(boost)motor(0,-.035,.171);else{motor(0,-.039,.131);for(const s of sides)motor(s*.202,-.054,.092,.474)}
 checks(0,.182,.341,.318,8)
})}
