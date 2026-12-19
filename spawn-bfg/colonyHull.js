// Compact pre-Imperial ships: paired drum drives, enamel collars, low and
// split forecastle. No later Navy ram. Facing -Z. Fit is a visual index.
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='u8',shader=material(),detailRange=[.25,1]
export function mesh(m,lod,t){
 const k=t.colonyHull,scout=k>=4&&k<=6,large=k>6,fine=lod<2
 build(m,g=>{
  const deep=[.235,.042,242],gun=[.438,.052,235],shell=[.82,.034,99],brass=[.757,.122,74],glass=[.88,.12,191]
  const paint=large?[.442,.114,274]:scout?[.646,.171,41]:[.465,.108,195]
  function box(c,x,y,z,w,h,l,b=.009){g.color(...c);g.box([x-w/2,y-h/2,z-l/2],[x+w/2,y+h/2,z+l/2],b)}
  function tube(c,x,y,z,d,r,end=r){g.color(...c);g.cylinder([x,y,z],[x,y,d],r,end,fine?16:8)}
  function shine(fn){g.save();g.emissive(.81,.14,186,1.7);fn();g.restore()}
  g.metalness(.42);g.roughness(.41)
  const W=scout?.77:1
  box(gun,0,-.042,.015,.425*W,.347,.792,.084)
  box(deep,0,-.155,-.035,.256*W,.28,.64,.061)
  box(brass,0,-.293,-.068,.095,.023,.38)
  box(paint,0,.112,.014,.377*W,.155,.591,.048)
  for(const side of [-1,1]){
   const x=side*.221*W
   tube(gun,x,-.04,.119,.383,.135*W,.167*W)
   tube(paint,x,-.04,.198,.367,.17*W,.19*W)
   for(const z of [.23,.31,.365])tube(brass,x,-.04,z,z+.017,(z+.13)*.12*W+.138*W)
   tube(deep,x,-.04,.38,.47,.137*W,.16*W);tube(shell,x,-.04,.464,.482,.164*W)
   tube(deep,x,-.04,.481,.489,.141*W);shine(()=>tube(glass,x,-.04,.487,.496,.101*W))
   const a=side*.133*W
   g.color(...shell);const nodes=[]
   for(const y of [-.18,.156])for(const [u,v] of [[.045,-.405],[.15,-.411],[.321,-.28],[.312,-.158],[.06,-.073]])nodes.push([side*W*u,y,v+.119*y])
   g.hull(nodes);box(paint,a,.162,-.262,.077,.016,.191)
   box(brass,a,.174,-.187,.079,.012,.026)
   if(scout){g.color(...brass);g.cylinder([a,-.04,.153],[side*.431,.15,.318],.026,.012,8);box(paint,side*.4,.128,.275,.067,.155,.237,.024)}
   if(large){
    box(deep,side*.276,-.022,-.004,.17,.27,.411,.034)
    for(const y of [-.164,.115])box(brass,side*.298,y,-.005,.165,.026,.414)
    for(let i=0;i<4;i++){
     const z=-.147+i*.096,lance=k===8||i<2
     box(gun,side*.352,-.029,z,.068,.191,.083)
     for(const y of lance?[-.021]:[-.062,.01]){
      g.color(...(lance?shell:gun));g.cylinder([side*.37,y,z],[side*.47,y,z],.027,.02,8)
      g.color(...brass);g.cylinder([side*.458,y,z],[side*.483,y,z],.024,.024,8)
     }
    }
   }
   if(fine)for(let i=0;i<4;i++)box(deep,side*.242*W,.143,.213+i*.038,.086,.035,.017,.003)
  }
  box(gun,0,.202,.187,.28*W,.232,.153,.025);box(brass,0,.3,.175,.393*W,.032,.121)
  box(deep,0,.344,.169,.346*W,.052,.114);shine(()=>box(glass,0,.346,.11,.27*W,.017,.014,.002))
  box(shell,0,.389,.159,.388*W,.041,.141)
  if(scout){g.color(...brass);g.torus([0,.29,-.018],[0,0,1],.151,.022,16);shine(()=>tube(glass,0,.29,-.038,.001,.04))}
  const guns=k===2?2:k===4||k===5?0:1
  for(let i=0;i<guns;i++){
   const z=-.229+i*.203,y=.248+i*.104
   g.color(...brass);g.cylinder([0,.14,z],[0,y,z],.085,.098,12)
   box(gun,0,y,z,.195,.083,.123,.016)
   for(const x of large?[0]:[-.047,.047])tube(shell,x,y,z-.056,z-.181,.023,.016)
  }
  if(k===1||k===4){tube(deep,0,-.025,-.222,-.41,.074);tube(brass,0,-.025,-.399,-.438,.065,.046);tube(shell,0,-.025,-.438,-.492,.03);shine(()=>tube(glass,0,-.025,-.493,-.499,.017))}
  if(large)for(const x of [-.061,.061])for(const y of [-.101,.013]){
   tube(deep,x,y,-.25,-.41,.059);tube(gun,x,y,-.409,-.451,.051);tube(brass,x,y,-.442,-.45,.054);tube(shell,x,y,-.449,-.484,.031,.023)
  }
  if(k===3||k===5)for(const x of [-.051,.051])for(const y of [-.048]){
   tube(gun,x,y,-.184,-.445,.053);tube(brass,x,y,-.436,-.46,.052);tube(deep,x,y,-.458,-.464,.038)
  }
 })
}
