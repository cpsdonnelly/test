import {bore} from './hullPorts.js'
// XR Navy 01:42. The number of ports is illustrative, not FP.
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const detailRange=[.25,1],shader=material()

export function navy244(m,lod,kind,nova,forge=false,tubes=false){build(m,g=>{
 const steel=forge?[.5,.14,28]:[.56,.046,245],blue=[.38,.044,248],ice=forge?[.74,.045,77]:[.77,.026,233],trim=[.79,.1,77],black=[.21,.025,250],red=[.44,.12,24];g.metalness(.4);g.roughness(.47)
 const box=(c,x,y,z,w,h,d,b=.009)=>{g.color(...c);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
 const pipe=(c,x,y,z,d,r,t=r)=>{g.color(...c);g.cylinder([x,y,z],[x,y,z+d],r,t,14)}
 box(blue,0,-.066,.035,.52,.365,.72,.045);box(ice,0,.108,.028,.58,.078,.7);box(steel,0,.159,.016,.32,.076,.584);box(trim,0,.057,.02,.59,.017,.7)
 const battleship=['victis353','victory','apocalypse','emperor','oberon','retribution'].includes(kind),carrierBB=['emperor','oberon'].includes(kind)
 if(battleship){
  for(const side of [-1,1]){
   box(blue,.274*side,.081,.012,.157,.169,.484,.024)
   let bays=kind==='emperor'?4:kind==='oberon'?2:0
   if(bays)for(let j=0;j<bays;j++){
    const z=.203-j*.059;box(steel,.367*side,-.024,z,.16,.234,.059,.006);box(black,.45*side,-.016,z,.014,.144,.051,.002);box(ice,.382*side,.106,z,.161,.026,.056,.003);box(trim,.457*side,-.083,z,.012,.021,.044,.002)
   }
   if(carrierBB){box(ice,.29*side,.153,-.301,.146,.087,.132,.02);for(let j=0;j<2;j++)pipe(steel,(.26+.06*j)*side,.16,-.442,.111,.024)}
   if(['victis353','victory','apocalypse','oberon'].includes(kind)){
    const count=kind==='victis353'?4:kind==='victory'?4:kind==='oberon'?2:6
    for(let i=0;i<count;i++){
     const z=kind==='victis353'?-.018+.068*i:kind==='oberon'?.028+.06*i:-.246+(.5+i)*.48/count,w=kind==='victis353'?.057:kind==='oberon'?.053:.42/count
     box(ice,side*.264,.161,z,.175,.057,w,.009);box(trim,.342*side,.18,z,.044,.031,w*.58,.005)
     box(steel,.277*side,-.071,z,.152,.205,w,.009)
     g.color(...trim);g.cylinder([side*.336,-.061,z],[side*.384,-.061,z],.052,.051,12)
     g.color(...ice);g.cylinder([side*.383,-.061,z],[side*.493,-.061,z],.034,.025,12)
    }
   }
   box(red,side*.209,.258,.317,.101,.181,.137,.014)
   g.color(...trim);g.cylinder([side*.208,.338,.317],[side*.208,.478,.317],.046,.004,10)
  }
  for(let i=0;i<(kind==='victis353'?0:carrierBB?2:3);i++){
   const z=-.17+.151*i,y=.2+.057*i;box(steel,0,(.19+y)/2,z,.209,y-.172,.156)
   g.color(...trim);g.cylinder([0,y,z],[0,y+.023,z],.088,.085,14)
   g.color(...blue);g.cylinder([0,y+.02,z],[0,y+.082,z],.081,.068,14)
   if(kind==='retribution')pipe(ice,0,y+.053,z-.163,.121,.022,.026)
   else for(const x of [-.04,0,.04])pipe(ice,x,y+.053,z-.131,.102,.014,.018)
  }
 }
 const grand=['exorcist396','avenger396','vengeance396'].includes(kind),mixed=kind==='arm396'||kind==='vengeance396',hangar=kind==='exorcist396'
 if(grand){
  box(blue,0,.211,.016,.224,.052,.482,.012);box(trim,0,.239,.008,.056,.015,.429,.004)
  for(const x of [-.073,.073])for(let j=0;j<6;j++)box(steel,x,.245,.194-j*.075,.052,.029,.049,.006)
  for(const side of [-1,1]){box(steel,side*.128,.317,.302,.091,.184,.102,.011);box(trim,side*.128,.407,.302,.098,.019,.117,.005)}
 }
 if(grand)for(const side of [-1,1]){box(steel,side*.229,.136,.018,.163,.106,.54,.017);for(let j=0;j<5;j++){box(trim,.223*side,.192,-.18+j*.092,.156,.014,.017,.003)}box(red,side*.236,.205,.239,.119,.054,.124,.012)}
 const carrier=hangar||kind==='mars'||kind==='dictator'
 if(forge){
  box(red,0,.223,-.067,.201,.058,.33,.02)
  g.color(...trim);g.cylinder([0,.243,-.057],[0,.28,-.057],.094,.09,16)
  g.color(...blue);g.cylinder([0,.28,-.057],[0,.346,-.057],.088,.066,14)
  pipe(ice,0,.314,-.237,.145,.021,.026)
  for(const side of [-1,1]){box(red,.145*side,.326,.301,.073,.125,.097);box(trim,.145*side,.392,.301,.076,.016,.098,.003)}
 }
 const battlecruiser=kind==='arm396'||kind==='mars'||kind==='overlord'
 if(battlecruiser){
  box(blue,0,.222,-.01,.202,.072,.434,.017)
  for(const [z,h] of [[-.079,.258],[.123,.382]]){
   if(z>0){box(steel,0,.313,.134,.208,.13,.173,.012);box(trim,0,.374,.134,.21,.014,.173,.004)}
   g.color(...trim);g.cylinder([0,h-.006,z],[0,h+.014,z],.085,.085,14)
   // Tapered macro housing, retaining the short single barrel set.
   g.color(...blue);g.cylinder([0,h+.012,z],[0,h+.076,z],.083,.065,16)
   const mid=h+.044
   pipe(blue,0,mid,z-.137,.09,.017)
   pipe(steel,0,mid,z-.067,.025,.024)
   for(const d of [.113,.12,.127])pipe(trim,0,mid,z-d,.003,.021)
   pipe(ice,0,mid,z-.143,.005,.02);pipe(black,0,mid,z-.145,.002,.015)
  }
 }
 if(kind==='dictator'){box(red,0,.201,.156,.24,.026,.152);for(const x of [-.057,.057])box(ice,x,.217,.156,.021,.012,.128,.002)}
 if(carrier)for(const side of [-1,1]){
  box(blue,side*.313,-.043,.116,.188,.23,.248,.019)
  for(const z of (hangar?[.042,.12,.198]:[.057,.176])){
   box(black,side*.407,-.054,z,.024,.125,hangar?.066:.098,.005)
   box(ice,side*.353,.081,z,.193,.036,.112,.006)
   box(trim,side*.438,.101,z,.024,.013,.099,.003)
   box(steel,side*.374,-.137,z,.175,.04,.114,.004)
   g.save();g.emissive(.8,.12,75,2);box(trim,side*.421,-.099,z,.009,.017,.08,.002);g.restore()
  }
 }
 // Broadside housings carry through to the plan view at tabletop zoom.
 if(kind==='gothic'||mixed||kind==='lunar'){
 for(let i=kind==='gothic'?0:2;i<4;i++)for(const side of [-1,1]){
 const z=-.202+.122*i;box(blue,side*.258,.144,z,.182,.108,.09,.016);box(trim,side*.26,.201,z,.129,.012,.026,.003);
 g.color(...ice);g.cylinder([side*.35,.018,z],[side*.478,.018,z],.025,.019,8)
 }}
 if(kind==='tyrant'){for(const i of [-1,1]){box(red,i*.239,.146,-.126,.106,.074,.207,.014);box(trim,i*.24,.184,-.112,.092,.012,.018,.003)}}
 if(kind==='relentless'){
  // Single forward rake below the bridge as the line cruisers.
  {
   function blade(c,rings){
    g.color(...c)
    let last
    for(const [y,z,d,w] of rings){
     const x=0
     const ring=[[-1,-.76],[-.7,-1],[.7,-1],[1,-.76],[1,.76],[.7,1],[-.7,1],[-1,.76]].map(([a,b])=>[x+a*w,y,z+b*d])
     for(let i=0;i<8;i++){
      const j=(i+1)%8
      if(last)g.quad(last[i],last[j],ring[j],ring[i]);else g.tri([x,y,z],ring[j],ring[i])
      if(y===rings[rings.length-1][0])g.tri([x,y,z],ring[i],ring[j])
     }
     last=ring
    }
   }
   blade(blue,[[-.22,.288,.091,.042],[-.287,.279,.071,.037],[-.36,.257,.031,.032],[-.453,.24,.021,.022],[-.462,.239,.018,.018]])
   blade(steel,[[-.24,.285,.09,.044],[-.259,.285,.087,.046],[-.277,.281,.078,.043]])
   blade(trim,[[-.365,.255,.03,.033],[-.376,.253,.029,.033]])
   blade(ice,[[-.427,.244,.024,.026],[-.44,.24,.024,.026]])
  }
  // Paired armoured feed trunks and a white recognition band across each shoulder.
  for(const side of [-1,1]){
   box(blue,side*.19,.154,-.026,.104,.06,.368,.012)
   box(trim,side*.19,.186,-.026,.024,.009,.351,.003)
   for(const z of [-.146,-.105])box(ice,side*.19,.191,z,.108,.012,.022,.003)
  }
 }
 if(kind==='lunar')box(ice,0,.202,.004,.071,.02,.368,.006)
 if(kind==='gothic'){for(const side of [-1,1]){g.color(...trim);g.cylinder([side*.113,.278,.289],[side*.113,.463,.289],.03,.004,8)}}
 const rim=[[0,-.454],[.058,-.446],[.225,-.385],[.316,-.339],[.333,-.278]];for(const side of [-1,1]){
 const pts=[];for(const [x,z] of rim)for(const y of [-.237,.142])pts.push([side*x*(1-y*.21),y,z+y*.12]);g.color(...red);g.hull(pts.concat([[0,.142,-.264],[0,-.237,-.307]]))
 for(let j=1;j<rim.length;j++)for(const y of [-.231,.14]){const f=([x,z])=>[side*x*(1-y*.21),y,z+y*.12];g.color(...trim);g.cylinder(f(rim[j-1]),f(rim[j]),.009,.009,6)}
 for(let i=0;i<(['victory','apocalypse'].includes(kind)?0:kind==='victis353'?3:carrier||carrierBB?4:8);i++){const z=-.232+i*.061;if(kind==='gothic'||(mixed||kind==='lunar')&&i>=4){if(i%2===0){box(blue,side*.267,-.056,z+.03,.122,.216,.112,.02);box(trim,side*.326,.028,z+.03,.024,.03,.105);g.color(...ice);g.cylinder([side*.307,-.053,z+.03],[side*.469,-.053,z+.03],.046,.029,10);box(steel,side*.199,.155,z+.03,.06,.052,.086)}continue}
 box(steel,.272*side,-.073,z,.076,.222,.058,.005);box(black,.31*side,-.071,z,.018,.147,.046,.003);box(ice,.199*side,.161,z,.045,.065,.016,.003)
 for(const h of [-.106,-.04]){g.color(...steel);g.cylinder([.31*side,h,z],[(kind==='tyrant'&&i<4?.455:.421)*side,h,z],.017,.015,8);const tip=(kind==='tyrant'&&i<4?.455:.421)*side;g.color(...black);g.cylinder([tip,h,z],[tip+side*.002,h,z],.0105,.0105,10)}}
 for(let i=0;i<3;i++){const z=.262+i*.041;box(blue,side*.264,0,z,.083,.4,.04);box(ice,side*.307,.074,z,.009,.093,.016,.002)}
 // The 20cm forge cruisers and Relentless share this shorter stern.
 const compact=forge||kind==='relentless'
 for(const y of [-.156,.03]){
  const x=side*(compact?.137:.154),r=compact?.74:1
  pipe(steel,x,y,.362,.105,.102*r,.115*r);pipe(trim,x,y,.461,.018,.119*r);pipe(black,x,y,.478,.012,.088*r)
  g.save();g.emissive(.8,.12,211,2);pipe(ice,x,y,.49,.006,.059*r);g.restore()
 }
 }
 box(ice,0,-.05,-.278,.658,.366,.035);if(nova){box(blue,0,-.257,-.34,.251,.12,.174,.018);box(trim,0,-.249,-.424,.208,.105,.018);pipe(ice,0,-.268,-.611,.191,.047,.047);for(const z of [-.577,-.562,-.547,-.444])pipe(trim,0,-.268,z,.007,.055);pipe(black,0,-.268,-.615,.005,.039)
 }else if(grand&&!tubes){box(steel,0,-.198,-.382,.394,.105,.112,.021);box(trim,0,-.197,-.439,.27,.042,.009,.004) }else if(!carrierBB){
  const rows=kind==='relentless'?4:3
  const front=(x,y)=>-.446+.365*(Math.abs(x)-.058*(1-y*.21))+y*.12
  for(const side of [-1,1])for(let row=0;row<rows;row++)bore(g,side*.136,-.169+row*(rows===4?.079:.106),.038,.031,front)
  if(kind==='retribution'||kind==='victory')for(let row=0;row<3;row++)bore(g,0,-.169+row*.106,.034,.031,(x,y)=>-.454+Math.abs(x)*.138+y*.12)
 }
 if(battlecruiser){
  // Raised gallery and heat fins aft of the stepped dorsal pair.
  box(blue,0,.242,.288,.446,.218,.124,.021);box(ice,0,.344,.287,.399,.044,.109)
  box(steel,0,.393,.288,.241,.085,.073)
  box(trim,0,.437,.287,.392,.029,.097,.006)
  g.save();g.emissive(.85,.125,75,1.7);box(trim,0,.461,.287,.352,.022,.087,.004);g.restore()
  box(blue,0,.484,.287,.387,.028,.096,.006)
  for(const x of [-.13,0,.13]){g.color(...trim);g.cylinder([x,.491,.287],[x,x?.543:.61,.287],.021,.003,10)}
  box(steel,0,.176,.396,.363,.084,.098,.011)
  for(let j=0;j<4;j++)box(black,0,.222,.36+j*.021,.297,.014,.013,.003)
 }else{
 box(blue,0,.213,.304,.41,.155,.134);box(ice,0,.285,.302,.37,.049,.112);box(steel,0,.35,.307,.225,.098,.071);box(trim,0,.4,.307,.33,.038,.092);g.color(...ice);g.cylinder([0,.411,.31],[0,.5,.31],.034,.003,10)
 }
})}
