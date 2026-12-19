import {outstanding,uncheckedHold} from './boardingPolicy.js'
import {boardingGoal,supplyThreshold,searchHull} from './rules.js'
import {beaconRules} from './rules.js'
/* Positional priors. These describe what a move is worth to Sharp, not actual VP.
   The sheet chooses a tactic; optional card objectives are additive. No ship or
   battle is retained here. Search can switch tables between successive calls. */
export const sheetTactics={
 '10021':{aim:'cargoGuard'},
 '10025':{aim:'orbit',intact:true},
 '10029':{aim:'orbit'},
 '10061':{aim:'star'},
 '10073':{aim:'fireship'},
 '10077':{aim:'colony'},
 '10085':{aim:'runner'},
 '10101':{aim:'flame'},
 '10102':{cards:true},
 '10103':{aim:'stones'},
 '10141':{aim:'centralRoad',cards:true},
 '10146':{aim:'rift',cards:true},
 '10171':{aim:'cover'},
 '10241':{aim:'thebes'},
 '10276':{aim:'protectors'},
 '10506':{aim:'arina'},
 '10511':{aim:'destiny'},
 '20111':{aim:'evade'},
 '30016':{aim:'convoy'},
 '30026':{aim:'deck'},
 '30031':{aim:'scout'},
 '30102':{aim:'castellans'},
 '30103':{aim:'dragon'},
 '30104':{aim:'pursuit'},
 '30201':{aim:'solar'},
 '30202':{aim:'infiltration'},
 '30511':{aim:'convoy'},
 '40011':{aim:'screen',hostages:true},
 '40016':{aim:'boarding'},
 '40102':{aim:'cargoDefence'},
 '40111':{aim:'screen'},
 '50051':{cards:true},
 '50102':{aim:'depots'},
 '50506':{aim:'spy'},
 '60002':{aim:'solar'},
 '60003':{aim:'solar'},
 '60016':{aim:'planetRing'},
 '60202':{aim:'planetAssault'},
 '60203':{aim:'solar'},
 '60211':{aim:'airfields'},
 '60216':{aim:'patrol'},
 '60502':{aim:'planetAssault'},
 '60503':{aim:'hulkTow'},
 '70011':{aim:'cargoCache'},
 '70016':{aim:'platformCodes'},
 '70101':{aim:'boarding'},
 '70141':{aim:'prize'},
 '70501':{aim:'scans'},
 '70506':{aim:'scans'},
 '70511':{aim:'transfer'},
 '80002':{aim:'mouse'},
 '80111':{aim:'adelphia'},
 '80506':{aim:'intercept'},
 '90004':{aim:'crowe'},
 '90026':{aim:'hive'},
 '90041':{aim:'wrecks'},
 '90046':{aim:'fieldSalvage'},
 '90056':{aim:'moon'},
 '90101':{cards:true},
 '90102':{aim:'mines'},
 '90103':{aim:'boarding'},
 '90104':{aim:'captive'},
 '90105':{cards:true},
 '90121':{aim:'flagship'},
 '90125':{aim:'daemons'},
 '90145':{aim:'solar'},
 '90185':{aim:'flagEscape'},
 '90501':{aim:'rescue'},
 '90502':{aim:'mantis'},
}

/* The API supplies current gameplay functions; read the board and its size live.
   The call site only builds this table once, not once per candidate move. */
export function makeObjectiveAI(board,api){
 const {speedM,maxTurns,alive,crippled,terr,isPlanet,in744,shipPts,mindOf,ATK,DEF,
  isPrizeTarget,isSearchTarget,blocked785,boardable785,theft785,cargoValue784,stack784,
  capacity75,patrol1062,scout1062,ground1062,race1061,claim67,cross908,onTable,
  clear895,aim1044,goal1075,segDist,range1071,hulls1070,dock,doomed50,cover843,
  escapeDirection,fwd,line772,kindOf}=api
 /* A ship feels an objective four moves away. A hold already under way
    is worth the full award; a new arrival can only score next round. */
 const winValue=()=>board.current().ships.reduce((a,q)=>a+(q.fixed?0:q.pts||0),0)/2;
 function proximity(s,x,z,px,pz,r){const d=Math.hypot(x-px,z-pz)-r,mv=Math.max(.5,speedM(s));return d<=0?1:Math.max(0,1-d/(4*mv))}
 function ringValue(s,x,z,px,pz,R,w=.3){const d=Math.abs(Math.hypot(x-px,z-pz)-R)-w,mv=Math.max(.5,speedM(s));
  return d<=0?1:Math.max(0,1-d/(4*mv))}
 const progress=()=>{const T=maxTurns();return isFinite(T)?Math.min(1,board.current().turn/T):.5};
 function orbitValue(s,x,z){
  if(!alive(s)||s.fixed||s.low||s.bonus744||board.plan().intact&&crippled(s))return 0
  const p=terr().find(t=>isPlanet(t)&&Math.hypot(t.x,t.z)<.01);if(!p)return 0
  const r=p.r+p.well+s.base,inside=Math.hypot(x-p.x,z-p.z)<=r+1e-6
  if(s.hold744===board.current().turn&&in744(s)&&inside)return shipPts(s)
  if(board.current().turn>=maxTurns()||s.braced>board.current().turn)return 0
  return shipPts(s)*.5*proximity(s,x,z,p.x,p.z,r)
 }
 function packetValue(s,x,z){
  if(board.current().link731||s.team!==ATK())return 0
  const t=s===board.current().mara731?board.current().contact731:s===board.current().contact731?board.current().mara731:null
  return t&&alive(t)?winValue()*.5*proximity(s,x,z,t.x,t.z,1):0
 }
 function boardingValue(s,x,z){
  if(s.team!==ATK()||s.fixed||s.med724||s.low)return 0
  const prizes=board.mission().board==='prizes',med=board.mission().board==='supplies'
  if(!prizes&&!med&&s.cls!==searchHull)return 0
  let caps=0,wins=0,n=0,best=0
  for(const t of board.current().ships)if(t.team!==s.team){
   if(prizes&&t.won714){wins++;if(!t.escort)caps++}
   if(med&&t.cargo724||!prizes&&!med&&uncheckedHold(t))n++
  }
  if(prizes&&outstanding(wins,caps)<=0)return 0
  for(const t of board.current().ships){
   if(t.team===s.team||!alive(t)||t.low||t.hulk)continue
   if(prizes?!isPrizeTarget(s,t):!isSearchTarget(s,t))continue
   if(prizes&&t.escort&&wins-caps>=boardingGoal.wins-boardingGoal.capitals&&caps<boardingGoal.capitals)continue
   const share=prizes?1/boardingGoal.wins:med?(7-supplyThreshold(s))/6:1/Math.max(1,n)
   best=Math.max(best,share*proximity(s,x,z,t.x,t.z,s.base+t.base))
  }
  return best*winValue()
 }
 function salvageValue(s,x,z){if(s.fixed||s.low||s.team>1)return 0;let value=0
  for(const c of board.current().field780||[])if(!c.taken){const n=proximity(s,x,z,c.x,c.z,s.base);value=Math.max(value,n*(n===1?1:.72))}
  return value*winValue()*(s.transport?3:s.escort?1:2)/16}
 function platformValue(s,x,z){const p=board.current().lab779;
  if(!p||p.off||s.fixed||s.low||s.team>1||s.denied779||p.link779&&p.link779!==s)return 0
  const n=proximity(s,x,z,p.x,p.z,s.base+p.base);return 400*n*(n===1?1:.62)*Math.min(1,s.hp/8)}
 function cacheValue(s,x,z){if(s.fixed||s.low||s.team>1)return 0;let value=0
  for(const c of board.current().caches774||[]){const t=c.owner
  if(t){if(t.team===s.team||t.hulk||t.phase137||blocked785(s)||!boardable785(s,t)||board.current().caches774.find(q=>q.owner===t)!==c)continue
  const n=proximity(s,x,z,t.x,t.z,s.base+t.base+.03)
  if(n>0)value=Math.max(value,theft785(s,t)*n*(n===1?1:.55));continue}
  const n=proximity(s,x,z,c.x,c.z,s.base);if(n>0)value=Math.max(value,cargoValue784(stack784(c))*n*(n===1?1:.7))}return value}
 function patrolRisk(t,x,z,r){if(board.current().alarm1071||t.unit?.route1071==null)return 0
  const lead=t.unit.ships.find(alive);if(!lead)return 0
  const sign=Math.cos(lead.yaw)<0?1:-1,d=Math.min(...t.unit.ships.filter(alive).map(speedM)),end=lead.z+(Math.abs(lead.z+sign*d)>5.55?-sign:sign)*d
  return Math.max(0,r-segDist(t.x,t.z,t.x,end,x,z))*48}
 function infiltrate(s,x,z,yaw=s.yaw){let threat=0;const plan=!s.seen1071&&mindOf(s.team)==='sharp';const r=range1071(s)+.25
  for(const t of board.current().ships)if(t.team!==s.team&&alive(t)&&!t.low){const d=segDist(s.x,s.z,x,z,t.x,t.z);threat=Math.max(threat,Math.max(0,r-d)*(s.seen1071?5:plan?48:16),plan?patrolRisk(t,x,z,r):0)}
  return 48*x-12*Math.sin(yaw)-threat-26*Math.max(0,Math.abs(z)-5.25)}
 function cardValue(s,x,z){
  const task=board.current().tasks750?.[s.team];if(!task||task.empty||s.fixed||s.low||!alive(s))return 0
  const own=t=>t.team===s.team,live=t=>alive(t)&&!t.disengaged&&!t.off
  if(task.k===12||task.k===6){
   const r=terr().find(t=>t.central754);if(!r||board.current().ships.some(t=>own(t)&&t.passed754))return 0
   return (s.escort?84:s.bismark776?0:40)*proximity(s,x,z,r.x,r.z,s.base+(r.r||.25))
  }
  if(task.k===14){if(line772(s.team)>=4)return 0
   if(s.escort&&s.unit.ships.filter(t=>t.line772||live(t)).length<3)return 0
   return (s.escort?38:kindOf(s.cls)==='bb'?132:88)*(1+(s.team===ATK()?z:-z)/board.depth())/2
  }
  if(task.k===13)return Math.max(0,...board.current().ships.filter(t=>!own(t)&&t.escort&&live(t)).map(t=>36*proximity(s,x,z,t.x,t.z,2)))
  const t=board.current().ships[task.mark];if(task.k===2&&!task.hit&&t&&live(t))return 70*proximity(s,x,z,t.x,t.z,s.base+t.base)
  return 0
 }
 const aims={
  fieldSalvage:salvageValue,platformCodes:platformValue,cargoCache:cacheValue,
   rift:(s,x,z)=>-shipPts(s)*Math.max(0,1-(board.width()-board.current().side775*x)/(.6*(board.current().turn+1)))**2,centralRoad:(s,x,z)=>alive(s)&&!s.fixed&&!s.low&&!crippled(s)?shipPts(s)*proximity(s,x,z,0,0,2)*(board.current().turn>=maxTurns()?1:.35):0,orbit:orbitValue,transfer:packetValue,
   boarding:boardingValue,
 /* Planet Strike: a stationary attacker touching the planet adds its hits + capacity in bombardment points each turn; */
 /* 31 points wins */
   strike:(s,x,z)=>!board.current().strike75||s.team!==ATK()||s.fixed||board.current().bp75>=31?0:winValue()*(s.hp+capacity75(s))/31*proximity(s,x,z,board.current().strike75.x,board.current().strike75.z,board.current().strike75.r+s.base),
 /* Planetary Assault and Iyanden: an attacker that can land troops holds the orbit band; */
 /* legacy positional weight per landing: 2 for a transport, 1 for other capacity */
   patrol:(s,x,z)=>patrol1062()?scout1062(s,x,z):ground1062()||race1061()?s.low||s.escort&&!s.transport?0:winValue()*.45*ringValue(s,x,z,board.current().apl.x,board.current().apl.z,1.55):0,
   planetRing:(s,x,z)=>s.low||s.escort&&!s.transport?0:winValue()*.45*ringValue(s,x,z,0,0,1.55),
   planetAssault:assaultValue,hulkTow:(s,x,z)=>s===board.current().hulk1053?proximity(s,x,z,board.current().fort1053.x,board.current().fort1053.z,.5)*150:assaultValue(s,x,z),
   
 /* Pelucidar: the defenders hold the orbit around the moon */
   moonRing:(s,x,z,yaw)=>s.team!==DEF()||s.fixed?0:winValue()*.15*ringValue(s,x,z,0,0,2.25),
 /* Conquest: at the end, each side scores the points of its uncrippled ships within 30cm of the centre */
   conquest:(s,x,z)=>crippled(s)||s.fixed?0:shipPts(s)*progress()*proximity(s,x,z,0,0,3-s.base),
 /* Domination: a beacon held uncontested scores a point a turn; 10 win. Worth less when another of ours already sits */
 /* there, and when the enemy also claims it */
   beacons:(s,x,z)=>beaconValue(s,x,z),
 };
 function assaultValue(s,x,z){if(!board.current().apl||s.team!==ATK()||s.low||s.fixed||s.escort&&!capacity75(s))return 0;
   return winValue()*Math.min(1,(s.transport?2*s.transport:1)/6)*ringValue(s,x,z,board.current().apl.x,board.current().apl.z??0,board.current().apl.r+.55)}
 function beaconValue(s,x,z){const R=board.current().relay67;if(!R?.spots||s.fixed)return 0;let best=0;
   for(const p of R.spots){const n=proximity(s,x,z,p.x,p.z,beaconRules.radius);
  if(!n)continue;
  const own=board.current().ships.some(q=>q!==s&&q.team===s.team&&alive(q)&&Math.hypot(p.x-q.x,p.z-q.z)<=beaconRules.radius),foe=claim67(p,board.current().ships)&(1<<(1-s.team));
     best=Math.max(best,n*(own?.2:1)*(foe?.6:1))}
   return winValue()/beaconRules.goal*best}
 aims.crowe=(s,x,z)=>{
  const d=Math.min(15,...board.current().ships.filter(q=>q.team!==s.team&&alive(q)).map(q=>Math.hypot(q.x-x,q.z-z)));
  return (s.crowe908?-75:32)*d-(board.current().blast908||[]).reduce((n,q)=>n+(cross908(q,s.x,s.z,x,z,s.base)?(s.crowe908?255:155):0),0)}
 aims.airfields=(s,x,z)=>s.team===DEF()?shipPts(s)*.6*Math.max(Math.abs(x)/board.width(),Math.abs(z)/board.depth()):Math.max(0,
   ...board.current().ships.filter(q=>q.team===DEF()&&alive(q)).map(q=>(q.air922?25:!q.escort&&crippled(q)&&s.weapons.some(w=>w.bays)?95:55)*proximity(s,x,z,q.x,q.z,2)))
 aims.mouse=(s,x,z)=>{
  const mice=s.team===DEF(),d=Math.min(12,...board.current().ships.filter(t=>t.team!==s.team&&alive(t)&&onTable(t)).map(t=>Math.hypot(x-t.x,z-t.z)));
  return mice?32*d-60*Math.max(0,1.8-Math.min(board.width()-Math.abs(x),board.depth()-Math.abs(z))):-24*d}
 aims.mantis=(s,x,z)=>{
  if(s.team!==ATK())return 0;
  if(s.ready1396)return 180*Math.max(Math.abs(x),Math.abs(z));
  const d=board.current().ships.find(q=>q.cls==='city496');
  return d?-200*Math.abs(Math.hypot(x-d.x,z-d.z)-s.base-d.base):0}
 aims.colony=(s,x,z)=>s===board.current().mantis895?-50*Math.hypot(x-board.current().nua895.x,z-board.current().nua895.z):s===board.current().nua895&&clear895()?-60*Math.hypot(x+6,z):0
 aims.runner=(s,x,z)=>s.runner882?-55*Math.hypot(x+8.75,z):board.current().soul882?90*proximity(s,x,z,board.current().soul882.x-1.5,board.current().soul882.z,1.5):0
 aims.arina=(s,x,z)=>s===board.current().arina877?0:(s.team===ATK()?30:90)*proximity(s,x,z,board.current().arina877.x,board.current().arina877.z,1.8)
 aims.captive=(s,x,z)=>{
  const t=board.current().holder877||board.current().trader877;
  return s.captive877?180*Math.max(Math.abs(x)/9,Math.abs(z)/6):t?125*proximity(s,x,z,t.x,t.z,.7):0}
 aims.daemons=(s,x,z)=>Math.max(0,
   ...board.current().ships.filter(q=>q.team!==s.team&&alive(q)&&!q.spectral66).map(q=>(q.hp<q.maxHp?60:25)*proximity(s,x,z,q.x,q.z,1.5)))
 aims.pursuit=(s,x,z)=>s.team===ATK()?30*x-Math.abs(z)*3:Math.max(0,
   ...board.current().ships.filter(q=>q.team===ATK()&&alive(q)).map(q=>75*proximity(s,x,z,q.x+1,q.z,1)))
 aims.flagship=(s,x,z)=>{
  const target=board.current().ships.find(q=>q.flag873&&q.team!==s.team);
  return target?70*proximity(s,x,z,target.x,target.z,2):0}
 aims.flagEscape=(s,x,z)=>s.flag871?-20*x:alive(board.current().arina871)?(s.team===ATK()?32:80)*proximity(s,x,z,board.current().arina871.x-1,board.current().arina871.z,1.2):0
 aims.spy=(s,x,z)=>s===board.current().arina868?s.spy868?100*Math.max(Math.abs(x)/9,Math.abs(z)/6):150*proximity(s,x,z,6,0,2):55*proximity(s,x,z,board.current().arina868.x,board.current().arina868.z,1.5)
 aims.destiny=(s,x,z)=>{
  const d=board.current().ships.find(q=>q.name==='Destiny'&&alive(q));
  if(!d)return 0;
  if(s===d)return -48*Math.max(0,
   ...board.current().ships.filter(q=>q.team===DEF()&&alive(q)).map(q=>proximity(s,x,z,q.x,q.z,1.5)));
  return (s.team===ATK()?28:45)*proximity(s,x,z,d.x,d.z,1)}
 aims.evade=(s,x,z)=>{
  const foes=board.current().ships.filter(q=>q.team!==s.team&&alive(q));
  return s.team===ATK()?-55*Math.max(0,...foes.map(q=>proximity(s,x,z,q.x,q.z,1.5))):Math.max(0,...foes.map(q=>(q.hp<q.maxHp?85:55)*proximity(s,x,z,q.x,q.z,1)))}
 aims.dragon=(s,x,z)=>s.team===ATK()?18*(x-s.x)-Math.abs(z)*2:Math.max(0,
   ...board.current().ships.filter(q=>alive(q)&&q.team===ATK()).map(q=>(q.cls==='voidDragon4'?95:35)*proximity(s,x,z,q.x+1,q.z,1)))
 aims.flame=(s,x,z)=>{
  const e=board.current().ships.find(t=>t.cls==='flame4'&&alive(t));
  if(!e)return 0;
  if(s===e)return -45*Math.max(0,
   ...board.current().ships.filter(t=>t.team===DEF()&&alive(t)).map(t=>proximity(s,x,z,t.x,t.z,1)));
  return (s.team===ATK()?30:38)*proximity(s,x,z,e.x,e.z,2)}
 aims.scans=(s,x,z)=>s.team===ATK()?board.current().ships.reduce((v,t,i)=>v+(t.team===DEF()&&alive(t)&&!s.scan973?.includes(i)?Math.max(0,10-2*Math.hypot(x-t.x,z-t.z)):0),0):0
 aims.adelphia=(s,x,z)=>s.fixed||!board.current().dock1051?0:proximity(s,x,z,board.current().dock1051.x,board.current().dock1051.z,s.team===ATK()?2.5:1.8)*(s.team===ATK()?160:55)
 aims.solar=aim1044
 aims.hive=(s,x,z)=>{
  const t=board.current().ships.find(q=>s.sol971?q.hive971:q.sol971&&alive(q));
  if(!t)return 0;
  const gap=Math.hypot(t.x-x,t.z-z)-s.base-t.base;
  return s.sol971?(gap<=.005?500:0)-26*Math.abs(gap):s.hive971?6*gap:-4*gap}
 aims.prize=goal1075
 aims.infiltration=(s,x,z)=>s.infiltrate1071?infiltrate(s,x,z):Math.max(0,
   ...board.current().ships.filter(q=>q.infiltrate1071&&alive(q)).map(t=>55*proximity(s,x,z,Math.min(8,t.x+2),t.z,1.5)))
 aims.intercept=(s,x,z)=>s.team===DEF()?20*x-3*Math.abs(z):Math.max(0,...hulls1070().filter(alive).map(t=>70*proximity(s,x,z,Math.min(8,t.x+2),t.z,2.4)))
 aims.deck=(s,x,z)=>s.team===ATK()?Math.max(0,
   ...board.current().ships.filter(m=>alive(m)&&m.deck959).map(m=>120*proximity(s,x,z,m.x,m.z,1.5))):0
 aims.depots=(s,x,z)=>s.team===ATK()?45*Math.max(0,
   ...board.current().ships.filter(q=>q.depot1384&&alive(q)).map(q=>proximity(s,x,z,q.x,q.z,2))):0
 aims.mines=(s,x,z)=>s.mines1388?-80*Math.hypot(x-8.2,z):0
 aims.rescue=(s,x,z)=>s.key1388?-45*Math.hypot(x,z):0
 aims.scout=(s,x,z)=>s.taska967?35*x-65*Math.max(0,
   ...board.current().ships.filter(t=>t.ecf967&&alive(t)).map(t=>Math.max(0,3.2-Math.hypot(x-t.x,z-t.z)))):0
 aims.shipyards=(s,x,z)=>{
  if(s.team!==ATK()||s.fixed||s.low)return 0
  const r=dock.report(board.current());let best=0
  for(const t of board.current().ships){if(t.team===s.team||!alive(t)||doomed50(t))continue
  const yard=['station','dock','inner'].includes(t.dockRole),needed=t.dockCost&&r.lost<r.need
  if(!yard&&!needed)continue
  const value=yard?(t.dockRole==='inner'?40:48):25
  best=Math.max(best,value*proximity(s,x,z,t.x,t.z,1.5))}
  return best}
 aims.moon=(s,x,z)=>board.current().owner845==null&&!s.braced?175*proximity(s,x,z,0,0,s.base+.25):0
 aims.wrecks=(s,x,z)=>Math.max(0,...(board.current().wreck844||[]).filter(w=>!w.gone&&w.claim840==null).map(w=>80*proximity(s,x,z,w.x,w.z,s.base+w.base)))
 aims.stones=(s,x,z)=>(board.current().stones844||[]).some(b=>segDist(b.x,b.z,b.x+3*Math.cos(b.a),b.z+3*Math.sin(b.a),x,z)<s.base+.1)?-48:0
 aims.cover=(s,x,z)=>cover843(x,z)?0:-12*(Math.hypot(x,z)<=1?3:Math.hypot(x,z)<=3?2:1)
 aims.star=(s,x,z)=>{
  const w=board.current().wreck840;
  return (w&&!w.gone&&w.claim840==null?135*proximity(s,x,z,w.x,w.z,s.base+w.base):0)-shipPts(s)*Math.max(0,1-Math.hypot(x,z)/2)}
 aims.cargoGuard=(s,x,z)=>{
  const targets=board.current().ships.filter(q=>q.team!==s.team&&alive(q)&&(s.cargo832||q.cargo832||q.flag832));
  return (s.cargo832?-50:35)*Math.max(0,...targets.map(q=>proximity(s,x,z,q.x,q.z,1.5)))}
 aims.fireship=(s,x,z)=>s.cls==='fire503'?60*Math.max(0,
   ...board.current().ships.filter(t=>t.team===DEF()&&alive(t)).map(t=>proximity(s,x,z,t.x,t.z,.75))):0
 aims.thebes=(s,x,z)=>{
  const h=board.current().ships.find(q=>q.thebes816&&alive(q));
  if(!h)return 0;
  if(s===h)return -35*Math.max(0,
   ...board.current().ships.filter(q=>q.team!==s.team&&alive(q)).map(q=>proximity(s,x,z,q.x,q.z,1)));
  return (s.team===ATK()?24:32)*proximity(s,x,z,h.x,h.z,1.5)}
 /* Protect the most exposed survivor, not just the lead hull. */
 aims.protectors=(s,x,z)=>{
  const tau=s.team===ATK(),q=board.current().ships.filter(m=>m!==s&&m.team===ATK()&&alive(m)).sort((a,b)=>a.hp-b.hp)[0];
  if(!q)return 0;
  return (tau?18:38)*proximity(s,x,z,q.x,q.z,tau?1.5:2)}
 /* Annual and Light and Darkness: prefer crossing to lining up a gun pass. */
 aims.screen=(s,x,z,yaw)=>{
  if(s.low||s.fixed)return 0
  if(s.freight683){const dir=escapeDirection(s);return dir*x*30+3*dir*fwd(yaw??s.yaw)[0]-Math.max(0,Math.abs(z)-board.depth()+1)*5}
  const screen=s.team===DEF(),host=!!board.plan().hostages&&board.current().host703&&!screen
  let v=0
  for(const q of board.current().ships){if(!alive(q)||q.low||q.team!==DEF()||!!q.freight683===host)continue
   v=Math.max(v,proximity(s,x,z,q.x+(host?0:screen?1:1.5),q.z,1.6))}
  return (screen?15:24)*v
 }
 aims.convoy=(s,x,z)=>s.freight683?25*x:Math.max(0,
   ...board.current().ships.filter(q=>q.freight683&&alive(q)).map(q=>(s.team===DEF()?24:40)*proximity(s,x,z,q.x+1,q.z,1.5)))
 aims.cargoDefence=(s,x,z)=>{
  if(s.freight683)return 0;
  let v=0;
  for(const q of board.current().ships)if(q.freight683&&alive(q))v=Math.max(v,proximity(s,x,z,q.x,q.z,1.2));
  return (s.team===DEF()?26:38)*v}
 aims.castellans=(s,x,z)=>s.team===ATK()?0:32*Math.max(0,
   ...board.current().ships.filter(q=>q.team===ATK()&&alive(q)).map(q=>proximity(s,x,z,q.x,q.z,1)))
 function value(s,x,z,yaw){
  const plan=board.plan()
  if(!plan)return 0
  const aim=aims[plan.aim]
  try{
   const v=aim?aim(s,x,z,yaw):0
   return (plan.cards?v+cardValue(s,x,z):v)||0
  }catch{return 0}
 }
 return {value,aims,proximity,cardValue,patrolRisk,infiltrate}
}
