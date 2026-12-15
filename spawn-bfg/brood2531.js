// Painted shellfish. Ivory growth edges, violet shield plates, fruit-coloured organs.
import {build,material} from 'lib/mesh'
export const shader=material()
export function brood2531(m,lod,k,f=0){build(m,g=>{
 const hive=k==='charybdis'||k==='proteus506',node=k==='scylla',wall=k==='guardian',hunt=k==='prowler',jaw=k==='carnivore',duct=k==='duct5',kr=duct||k==='kraken',fast=k==='vdrone',slow=k==='edrone',small=kr||fast||slow,heavy=kr||jaw
 const bit=i=>(f>>>i)&1,duo=i=>(f>>>i)&3,claw=f?bit(2):jaw,feel=f?duo(19):jaw||small?0:hive?2:1
 const bone=[.9,.055,82],amber=[.74,.14,64],shell=[.49,.16,302],rim=[.68,.142,320],ink=[.235,.055,313],meat=[.47,.154,6],ruby=[.74,.212,352],acid=[.9,.2,119],volt=[.82,.14,202]
 const n=lod>0?7:small?9:12
 g.smooth(1.15);g.roughness(.36)
 function egg(c,x,y,z,a,b,d,light=0){g.save();g.color(...c);if(light)g.emissive(...c,light);g.sphere([x,y,z],[a,b,d],n);g.restore()}
 function horn(c,s,p){g.color(...c);g.tube(p.map(([x,y,z])=>[s*x,y,z]),p.map(q=>[q[3],q[3]]),lod>0?5:8)}
 // Each scute is a bent arch swept back to a chevron, with a dark seam and raised lip.
 function plate(z,w,h,d,c,edge){
  const rows=[[.09,.34,.11],[.24,.91,.89],[.76,1,1],[.87,1,.96],[1,.92,.76],[.91,.68,.21]]
  function pt(i,j){const [t,a,b]=rows[i],r=j*Math.PI/10;return [Math.sin(r)*w*a,.001+h*b*Math.cos(r),z+d*(t-.53+.22*Math.cos(r)**4)]}
  for(let i=0;i<5;i++){g.color(...[z<-.3?c:ink,c,c,edge,ink][i]);for(let j=-5;j<5;j++)g.quad(pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1))}
 }
 const w=hive?.292:wall?.294:heavy?.29:fast||hunt?.204:slow?.268:.24
 egg(meat,0,-.05,-.014,w*.9,.205,.374)
 const count=k==='proteus506'?10:hive?7:small?4:5
 for(let i=0;i<count;i++){
  const u=i/(count-1),z=-.205+.483*u,r=w*(.68+.32*Math.sin(Math.PI*(u+.11)))
  plate(z,r*1.16,.258*r/w,.78/count,heavy&&i%2===0?bone:shell,heavy?amber:i%2?bone:rim)
  for(const s of [-1,1])horn(heavy?amber:bone,s,[[.04*r,.224*r/w,z+.057,.014],[.31*r,.241*r/w,z+.042,.019],[.78*r,.182*r/w,z+.018,.004]])
  if(!small||heavy)horn(bone,1,[[0,.154*r/w,z,.044],[0,.253*r/w,z+.037,.031],[0,.346*r/w,z+.093,.003]])
  for(const s of [-1,1])horn(heavy?bone:rim,s,[[r*.79,.04,z,.029],[r*.93,-.097,z+.015,.023],[r*.47,-.19,z+.046,.009]])
 }
 // Swimmer's tail and stabilising barbs
 for(const s of hive?[-1,0,1]:[1])horn(shell,1,[[s*.05,-.04,.262,.087],[s*.08,-.065,.36,.056],[s*.14+.04,-.096,.426,.025],[s*.16-.066,-.025,.5,.002]])
 egg(ruby,0,-.015,.334,.089,.092,.047,.43)
 for(const s of [-1,1]){
  if(!slow)horn(heavy?amber:bone,s,[[.082,0,.206,.053],[.219,.045,.282,.037],[fast||hunt?.37:.281,.077,.401,.003]])
  if(fast||hunt||slow||heavy)horn(heavy?shell:bone,s,[[.136,.023,-.147,.066],[.314,.013,-.074,.058],[.423,.052,slow?.002:.098,.041],[slow?.38:.461,.083,slow?.075:.244,.002]])
 }
 // Hood, inset eyes and teeth
 egg(ink,0,-.021,-.321,.216,.19,.124)
 plate(-.32,wall?.331:.26,.231,.193,heavy?bone:shell,heavy?amber:bone)
 for(const s of [-1,1]){
  egg(bone,.15*s,-.024,-.373,.082,.12,.067)
  egg(ink,.188*s,.066,-.404,.085,.105,.059)
  egg(amber,.19*s,.077,-.42,.071,.085,.053,.35)
  egg(ink,.193*s,.082,-.444,.046,.073,.036)
  egg(bone,.184*s,.117,-.475,.016,.023,.009,1)
  horn(bone,s,[[.193,-.071,-.366,.041],[.17,-.141,-.412,.024],[.126,-.145,-.452,.003]])
  if(bit(14))horn(amber,s,[[.11,.084,.073,.077],[.33,.182,.18,.069],[.471,.327,.38,.004]])
  if(s===1&&bit(15))plate(.01,.343,.324,.39,bone,amber)
  if(bit(16))for(let j=0;j<3;j++)horn(ink,s,[[.15,.059,.102+j*.055,.04],[.244,.2,.154+j*.055,.033]])
  if(bit(18))horn(amber,s,[[.15,.081,-.21,.076],[.32,.131,-.33,.045],[.299,.118,-.513,.005]])
  if(claw)horn(bone,s,[[.152,-.056,-.202,.107],[.355,-.083,-.333,.08],[.405,-.068,-.465,.061],[.342,-.059,-.547,.04],[.168,-.023,-.593,.002]])
  if(feel)for(let j=0;j<feel;j++)horn(j?ruby:meat,s,[[.052,-.124,-.35,.036],[.096,-.202,-.43,.027],[.178+j*.07,-.222,-.501,.018],[.201+j*.091,-.148,-.55,.011],[.143+j*.107,-.131,-.588,.003]])
 }
 // Acid rosettes; armoured strains may instead have paired hollow ducts.
 function bud(x,y,z,r,c){egg(meat,x,y,z,r,r*1.23,r*.99);egg(ink,x,y,z-.5*r,.83*r,r,.75*r);egg(c,x,y,z-.82*r,.65*r,.8*r,.62*r,.86)}
 if(duct||(f?duo(0)===1:jaw)){for(const s of [-1,1])for(const y of jaw||(!node&&bit(21))?[-.097,.06]:[0]){const x=s*.069;g.color(...amber);g.cylinder([x,y,-.399],[x,y,-.497],.078,.062,n);egg(ink,x,y,-.496,.054,.055,.011);egg(ruby,x,y,-.501,.029,.029,.01,.5)}}
 else if(small&&!feel&&!claw||(f?duo(0)>1:!wall)){for(const s of [-1,1])bud(.064*s,0,-.41,hive?.087:.066,duo(0)===2?volt:acid);if(kr||hive)bud(0,.111,-.394,.072,duo(0)===2?volt:acid)}
 // Thorax organs on raised shoulders above hood; plasma spines outboard of acid.
 if(f?bit(5):wall||hunt||jaw){egg(shell,0,.225,-.201,.16,.098,.097);for(const s of [-1,1])bud(s*.065,.302,-.231,.065,acid)}
 for(const s of [-1,1]){
  if(bit(4)){g.color(...bone);g.cylinder([s*.086,.23,-.127],[s*.086,.32,-.324],.085,.071,n);egg(ink,s*.086,.32,-.324,.06,.059,.019)}
  if(f?bit(6):node||jaw){const x=jaw?.223:.118;horn(bone,s,[[.099,.099,-.066,.063],[x,.304,-.127,.061],[x,.382,-.252,.042],[x,.406,-.319,.004]]);egg(volt,s*x,.371,-.24,.038,.054,.061,1)}
  if(f?bit(7):hive){egg(meat,s*.216,.195,-.18,.109,.132,.099);egg(bone,s*.234,.233,-.202,.088,.117,.079);egg(ink,s*.249,.268,-.225,.076,.09,.067);egg(ruby,s*.261,.296,-.238,.056,.066,.052,1)}
  if(f){let j=0;for(const [col,count] of [[acid,duo(8)],[volt,duo(10)],[ruby,duo(12)]])for(let i=0;i<count;i++){
   const z=-.123+.094*j++,x=w+.047;egg(bone,s*x,.016,z,.107,.12,.061);egg(ink,s*(x+.055),.035,z,.08,.111,.052);egg(col,s*(x+.094),.059,z,.061,.091,.046,.72)
  }}else if(node||hive||wall)for(const z of [-.059,.033]){const x=w+.047;egg(bone,s*x,.006,z,.109,.114,.052);egg(ink,s*(x+.062),.019,z,.079,.102,.048);egg(wall?volt:acid,s*(x+.096),.037,z,.062,.088,.04,.77)}
  if(hunt||fast)for(let i=0;i<2;i++)egg(amber,s*(w+.014),.032,.104+i*.061,.066,.074,.04,.41)
 }
 // Cysts clustered aft; synapse beacon sits proud of these on command strains.
 const cysts=(heavy?0:k==='proteus506'?5:hive?3:node?2:1)+bit(17)
 for(let i=0;i<cysts;i++)for(const s of [-1,1]){const z=.112+.056*i,x=s*w*(.969-.077*i);egg(ink,x,.098,z,.087,.096,.047);egg(ruby,x,.135,z,.073,.081,.038,.76)}
 if(hive||(node&&!bit(21))){egg(ink,0,.25,.057,.153,.108,.105);egg(ruby,0,.314,.057,.119,.113,.084,.46);for(const s of [-1,1])for(let j=0;j<(hive?3:1);j++)horn(bone,s,[[.069,.221,.021+.046*j,.041],[.171,.347,.048+.052*j,.028],[.141+.055*j,.451,.089+.051*j,.002]])}
})}
