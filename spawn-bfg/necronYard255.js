// A segmented living-metal sickle. -Z is forward; fittings are visual only.
import {build, material} from 'lib/mesh'
export const shader=material()
export function tomb255(m,lod,k,fit=0){build(m,g=>{
 const tomb=k==='cairn',grand=k==='reaper',harvest=k==='scythe',veil=k==='shroud',hound=k==='jackal',dart=k==='dirge',small=hound||dart,pulse=tomb||grand||harvest
 const war=fit&4,sideOnly=harvest||(fit&1),whips=pulse?1:((fit&1)+((fit>>1)&1)),fine=lod<2
 const jade=[.51,.078,174],pale=[.72,.05,163],iron=[.35,.044,190],onyx=[.21,.027,188],gold=[.76,.124,80],green=[.79,.21,142]
 g.metalness(.43);g.roughness(.38)
 const paint=c=>{g.color(...c);g.emissive(...green,c===green?.93:0)}
 const slab=(c,x,y,z,w,h,d,b=.009)=>{paint(c);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
 const spire=(c,x,y,z,h,r,t=r,n=8)=>{paint(c);g.cylinder([x,y,z],[x,y+h,z],r,t,n)}
 const taper=(c,x,z,y,w,d,h,r)=>{paint(c);let p=[];for(let u of [-1,1])for(let v of [-1,1])p.push([x+u*w,y,z+v*d],[x+u*w*r,y+h,z+v*d*r]);g.hull(p)}
 // Connected facet courses, raised plates and a continuous arc conductor in the rebate.
 function sickle(s,r,root,reach,span,w,y,scale,n){
  const section=(u,v,H)=>{let a=u*span,q=w*(1-.94*u**2)*v;return [s*(r+q)*Math.sin(a),y+scale*(H+.041*u*u),root-reach*(1-Math.cos(a))/(1-Math.cos(span))+q*Math.cos(a)]}
  for(let i=0;i<n;i++){
   const course=(c,points,gap)=>{paint(c);let p=[];for(let j of [i+gap,i+1-gap])for(let [v,h] of points)p.push(section(j/n,v,h));g.hull(p)}
   course(iron,[[-1,0],[-.76,-.103],[.72,-.121],[1,0],[.73,.064],[-.72,.064]],0)
   course(i%3===0?pale:jade,[[-.69,.056],[.69,.056],[.5,.103],[-.4,.13]],.036)
   course(green,[[-1,0],[-.85,.043],[-1.07,.015]],.017)
   if(fine)course(i%3===0?gold:pale,[[.67,.074],[1,0],[1.03,.025],[.78,.079]],.027)
  }
 }
 // Armoured wedge from the forward emitter to the pulse dais.
 let breadth=tomb?.174:grand?.15:harvest?.118:war?.135:dart?.077:.106
 paint(iron);g.hull([-1,1].flatMap(s=>[[s*.024,-.06,-.495],[s*.042,.062,-.444],[s*breadth,-.186,.22],[s*breadth,.091,.29],[s*.088,-.084,.469],[s*.075,.056,.472]]))
 slab(onyx,0,.081,-.015,.112,.081,.787,.021)
 slab(green,0,.125,-.041,.026,.016,.749,.005)
 for(let s of [-1,1]){
  if(tomb){sickle(s,.38,.235,.63,2.01,.118,-.012,1,10);sickle(s,.301,.421,.333,2.04,.065,-.014,.87,7)
   // Paired vaults frame the Cairn's pulse dais below its equator.
   taper(iron,s*.18,.258,-.113,.069,.159,.25,.85)
   taper(gold,s*.18,.258,.136,.058,.126,.027,.91)
   taper(jade,s*.18,.258,.162,.052,.114,.087,.66)
   for(const z of [.192,.234,.276,.318])slab(onyx,s*.18,.251,z,.054,.011,.023,.003)}
  if(grand){sickle(s,.4,.359,.475,1.85,.105,-.022,1,9);sickle(s,.294,.047,.416,1.65,.069,-.038,.76,6)}
  if(harvest)sickle(s,.425,.337,.63,2.18,.094,0,1,10)
  if(veil)sickle(s,.403,.202,.569,1.59,war?.131:.082,-.01,war?1.3:.78,8)
  if(hound)sickle(s,.415,.354,.525,1.94,.125,0,1.19,7)
  if(dart)sickle(s,.433,.42,.234,1.4,.079,0,.93,6)
  // Lightning nodes: paired cheek prisms, and/or outboard crowns bypassing the spine.
  function node(x,z,w,h){taper(onyx,s*x,z,.026,w,.057,h,.69);taper(gold,s*x,z,.026+h,w*.7,.042,.029,.95);taper(green,s*x,z,.054+h,w*.63,.038,.068,.43)}
  if(!sideOnly)node(.048,-.394,.046,.095)
  if(!small){const [x,z]=tomb?[.38,-.201]:grand?[.398,-.017]:harvest?[.423,-.063]:[.4,-.302];node(x,z,.041,.114);if(tomb||grand||veil&&!(fit&2))node(x-.008,z+.088,.042,.082)}
  // Reaper & scout sensor needles aft of the working arc.
  if(grand||veil&&!fit){const x=s*(grand?.254:.209),z=grand?.249:.126;spire(onyx,x,0,z,.153,.054,.045);taper(pale,x,z,.147,.032,.029,.232,.4);spire(green,x,.381,z,.035,.021,.018);spire(gold,x,.397,z,.079,.021,.002)}
  // Collector vanes flanking the radiant keel; no combustion nozzles.
  for(let i=0;i<(small?3:5);i++){const z=-.288+i*.064,x=s*(.058+.009*i);slab(i===0?gold:jade,x,.098,z,.052+i*.009,.082,.051,.011)}
  if(war)slab(pale,.097*s,.104,.118,.102,.128,.281,.026)
  if(dart){paint(pale);g.hull([[s*.041,.122,-.28],[s*.066,-.05,-.31],[s*.047,.031,.256],[s*.224,.018,.31]])}
 }
 // Particle whip: a single L/F/R emitter, even when the Shroud fits both conversions.
 if(whips===2)slab(gold,0,.143,-.254,.181,.021,.047,.006)
 if(whips){let w=tomb?.108:grand?.095:harvest?.085:whips===2?.081:.066;spire(gold,0,.1,-.254,.047,w,w*.86);spire(onyx,0,.145,-.254,.126,w*.85,w*.68);spire(green,0,.269,-.254,.034,w*.66,w*.44);spire(pale,0,.303,-.254,.053,w*.46,.008,4)}
 // Portal count = S. Gate wells sunk flush in the spinal gallery.
 const gates=tomb?4:pulse?3:dart?0:1
 for(let j=0;j<gates;j++){
  const z=gates===1?.058:-.134+.091*j
  spire(gold,0,.104,z,.052,.047,.043,12);spire(onyx,0,.155,z,.006,.035,.035,12);spire(green,0,.162,z,.005,.021,.021,10)
 }
 if(pulse){
  const r=tomb?.161:grand?.14:.124,z=tomb?.291:.254
  taper(onyx,0,z,.016,r,r*.87,.182,.73);taper(gold,0,z,.196,r*.76,r*.63,.038,.87);taper(jade,0,z,.233,r*.66,r*.54,.081,.63)
  spire(gold,0,.31,z,.027,.071,.069,16);paint(green);g.sphere([0,.393,z],.076,fine?14:9)
  paint(pale);g.torus([0,.386,z],[0,1,0],.099,.009,18)
 }else{
  const n=war?2:1;for(let j=0;j<n;j++){const x=(j-(n-1)/2)*.139;spire(gold,x,.088,.242,.059,.078,.069);taper(onyx,x,.242,.147,.05,.042,.163,.44);spire(green,x,.308,.242,.021,.025,.019)}
  if(veil&&!war){paint(pale);g.torus([0,.147,.234],[0,1,0],.118,.014,18)}
 }
})}
