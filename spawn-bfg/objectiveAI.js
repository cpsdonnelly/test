import {hammer,lartSuspects} from './hammer.js'
import {ashore} from './arcianr.js'
import {mawStrip} from './mawBlockade.js'
import {suspects} from './wolfHunt.js'
import {running} from './resvar.js'
import {postOf} from './wayStation.js'
import {gateOf,webGate} from './shatteredGate.js'
import {haven} from './haven.js'
import {besideComet,stayHidden} from './cometCover.js'
import {havenPull} from './lachlon.js'
import {treasureAim} from './treasure.js'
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
 '10151':{aim:'rift',visit:true},
 '90036':{aim:'wrecks'},
 '90113':{aim:'stabilise'},
 '90051':{aim:'dataCores'},
 '90141':{aim:'stones',visit:true},
 '10171':{aim:'cover'},
 '10241':{aim:'thebes'},
 '10276':{aim:'protectors'},
 '10506':{aim:'arina'},
 '10511':{aim:'destiny'},
 '20101':{aim:'haven'},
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
 '60101':{aim:'planetRing'},
 '40201':{aim:'treasure'},
 '40206':{aim:'cargoDefence'},
 '90401':{aim:'grapple'},
 '80511':{aim:'comet'},
 '90165':{aim:'webGate'},
 '90177':{aim:'narrows'},
 '70136':{aim:'fields'},
 '50103':{aim:'spire'},
 '70102':{aim:'heap',stays:true},
 '80521':{aim:'palace'},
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
 '20006':{aim:'lytan'},
 '90201':{aim:'lytan'},
 '90066':{aim:'choir',bolt:true},
 '90106':{aim:'raiderRun',bolt:true,stays:true},
 '30036':{aim:'hammer',stays:true},
 '90102':{aim:'mines',stays:true},
 '90103':{aim:'boarding'},
 '90104':{aim:'captive'},
 '90105':{cards:true},
 '90121':{aim:'flagship'},
 '90125':{aim:'daemons'},
 '90145':{aim:'solar'},
 '70121':{aim:'traitor'},
 '50111':{aim:'wayPost'},
 '40126':{aim:'belatis'},
 '60201':{aim:'arcianr'},
 '80206':{aim:'fularis'},
 '30116':{aim:'maw'},
 '40116':{aim:'norduun'},
 '40121':{aim:'tow'},
 '40021':{aim:'counter'},
 '80211':{aim:'traders'},
 '80126':{aim:'nebula'},
 '80201':{aim:'targets'},
 '90153':{aim:'targets'},
 '90185':{aim:'flagEscape'},
 '90501':{aim:'rescue',stays:true},
 '90502':{aim:'mantis',stays:true,spares:'city496'},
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
 /* A bonus for ending the game inside the enemy's deployment zone: worth one ship, late on. */
 function visitValue(s,z){
  const g=board.current(),left=maxTurns()-g.turn,edge=s.team===ATK()?z:-z
  if(left>2||s.fixed||s.low||!alive(s))return 0
  return 45*Math.max(0,1-Math.max(0,3-edge)/(4*Math.max(.5,speedM(s))))
 }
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
   rift:(s,x,z)=>!board.current().side775?0:-shipPts(s)*Math.max(0,1-(board.width()-board.current().side775*x)/(.6*(board.current().turn+1)))**2,centralRoad:(s,x,z)=>alive(s)&&!s.fixed&&!s.low&&!crippled(s)?shipPts(s)*proximity(s,x,z,0,0,2)*(board.current().turn>=maxTurns()?1:.35):0,orbit:orbitValue,transfer:packetValue,
   boarding:boardingValue,
 /* Wolves close on whichever sister may be the traitor; the prize is hers alive. */
   /* Raiders want the station inside gun range, not under their bows. */
   /* The pursuers steer for where the Demiurg will be next. */
   nebula:(s,x,z)=>s.team!==DEF()||s.fixed?0:winValue()*.3*Math.max(0,...board.current().ships.filter(q=>q.breaksFree&&alive(q)).map(q=>proximity(s,x,z,q.x,q.z-speedM(q),1.5))),
   traders:(s,x,z)=>s.team!==ATK()||s.fixed||s.low?0:winValue()*.3*Math.max(0,...running(board.current().ships).map(q=>proximity(s,x,z,q.x+speedM(q),q.z,2.5))),
   belatis:(s,x,z)=>{
    if(s.low||s.fixed)return 0
    if(s.worldKiller){const p=!s.spent129&&terr().find(isPlanet);return p?winValue()*proximity(s,x,z,p.x,p.z,p.r+p.well+s.base-.1):0}
    if(s.team!==ATK())return 0
    /* Hunters steer to where the nearest loaded evacuee will be, toward the left edge. */
    const prey=board.current().ships.filter(q=>q.evacuee40126&&alive(q)&&!q.low);if(!prey.length)return 0
    return winValue()*.35*Math.max(...prey.map(q=>proximity(s,x,z,q.x-speedM(q),q.z,2.5)))},
   wayPost:(s,x,z)=>{const t=postOf(board.current().ships);return s.team!==ATK()||!t||t.dead?0:winValue()*.5*proximity(s,x,z,t.x,t.z,2.5)},
   traitor:(s,x,z)=>s.team!==ATK()||s.fixed||s.low?0:winValue()*Math.max(0,...suspects(board.current().ships,board.current().turn).filter(alive).map(t=>proximity(s,x,z,t.x,t.z,s.base+t.base))),
 /* Planet Strike: a stationary attacker touching the planet adds its hits + capacity in bombardment points each turn; */
 /* 31 points wins */
   strike:(s,x,z)=>!board.current().strike75||s.team!==ATK()||s.fixed||board.current().bp75>=31?0:winValue()*(s.hp+capacity75(s))/31*proximity(s,x,z,board.current().strike75.x,board.current().strike75.z,board.current().strike75.r+s.base),
 /* Planetary Assault and Iyanden: an attacker that can land troops holds the orbit band; */
 /* legacy positional weight per landing: 2 for a transport, 1 for other capacity */
   patrol:(s,x,z)=>patrol1062()?scout1062(s,x,z):ground1062()||race1061()?s.low||s.escort&&!s.transport?0:winValue()*.45*ringValue(s,x,z,board.current().apl.x,board.current().apl.z,1.55):0,
   palace:(s,x,z)=>s.team!==ATK()||s.low||s.escort||s.hp<=s.maxHp/2?0:winValue()*.6*ringValue(s,x,z,0,0,1.3),
   planetRing:(s,x,z)=>s.low||s.escort&&!s.transport?0:winValue()*.45*ringValue(s,x,z,0,0,1.55),
   /* The Tau land troops. A crippled hive ship or cruiser of the first two forces is worth more off the far edge. */
   /* A Blackstone wants the planet closer; the defenders want a Blackstone inside their guns. */
   /* The hulk holds its bow on the exit and stays off the long edges; ambushers close on it. */
   tow:(s,x,z,yaw)=>s.towedHulk?winValue()*(.15*x*s.quest+.6*fwd(yaw??s.yaw)[0]*s.quest-.5*Math.max(0,Math.abs(z)-4)):s.team!==ATK()||s.fixed?0:winValue()*.3*Math.max(0,...board.current().ships.filter(q=>q.towedHulk&&alive(q)).map(q=>proximity(s,x,z,q.x+q.quest,q.z,2.5))),
   counter:(s,x,z)=>s.team!==ATK()||s.fixed||s.gasHold?0:winValue()*.3*Math.max(0,...board.current().ships.filter(q=>q.gasHold&&q.team!==ATK()&&alive(q)).map(q=>proximity(s,x,z,q.x+speedM(q),q.z,2.5))),
   norduun:(s,x,z)=>s.team!==ATK()||s.fixed?0:winValue()*.3*Math.max(0,...board.current().ships.filter(q=>q.norduunCargo&&alive(q)).map(q=>proximity(s,x,z,q.x+speedM(q),q.z,2))),
   /* A loaded minelayer wants the strip; the defenders want a minelayer inside their guns. */
   maw:(s,x,z)=>{
    if(s.fixed||s.low)return 0
    if(s.team!==ATK())return winValue()*.3*Math.max(0,...board.current().ships.filter(q=>q.minelayer&&alive(q)).map(q=>proximity(s,x,z,q.x,q.z,2.5)))
    if(!s.minelayer)return 0
    const {x0,x1}=mawStrip(board.width());return winValue()*.6*proximity(s,x,z,(x0+x1)/2,z,.5)},
   fularis:(s,x,z)=>{
    if(s.fixed)return 0
    if(s.fularis){const p=terr().find(isPlanet);return p?winValue()*Math.max(0,1-Math.max(0,Math.hypot(x-p.x,z-p.z)-p.r-s.base-4)/8):0}
    if(s.team===ATK())return 0
    return winValue()*.3*Math.max(0,...board.current().ships.filter(q=>q.fularis&&alive(q)).map(q=>proximity(s,x,z,q.x,q.z,2.5)))},
   arcianr:(s,x,z)=>s.team===ATK()?ashore({arcianr:true},board.current().ap)?0:assaultValue(s,x,z):s.low||s.fixed||s.escort||s.force===3||!crippled(s)?0:winValue()*.5*(x+board.width())/(2*board.width()),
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
  if(s.ready1396)return -180*Math.min(board.width()-Math.abs(x),board.depth()-Math.abs(z));
  const d=board.current().ships.find(q=>q.cls==='city496');
  return d?-200*Math.abs(Math.hypot(x-d.x,z-d.z)-s.base-d.base):0}
 aims.colony=(s,x,z)=>s===board.current().mantis895?-50*Math.hypot(x-board.current().nua895.x,z-board.current().nua895.z):s===board.current().nua895&&clear895()?-60*Math.hypot(x+6,z):0
 aims.runner=(s,x,z)=>s.runner882?-55*Math.hypot(x+8.75,z):0
 /* Crowe closes on the nearest ship not yet searched, or on the one a raid has pointed out. */
 aims.hammer=(s,x,z)=>{
  if(!s.huntsLart)return 0
  const g=board.current(),marks=g.pod?[{...g.pod,base:0,lead:hammer.pod}]:lartSuspects(g.ships,alive).map(t=>({x:t.x,z:t.z,base:t.base,lead:speedM(t)}))
  /* meet a running transport where it will be when he gets there, not where it is now */
  const speed=Math.max(1,speedM(s)),turns=t=>Math.max(1,Math.min(4,Math.ceil(Math.hypot(t.x-s.x,t.z-s.z)/(speed+t.lead))))
  /* staying west of the ships still to search lets them come to him; one that gets past is gone */
  const past=g.pod||!marks.length?0:Math.max(0,x-Math.min(...marks.map(t=>t.x))+s.base)
  return -.12*winValue()*past+winValue()*(g.pod?1:.5)*Math.max(0,...marks.map(t=>proximity(s,x,z,Math.max(-board.width(),t.x-t.lead*turns(t)),t.z,s.base+t.base)))}
 /* The lone raider scores by getting away in one piece, and trades shots on the way. */
 aims.raiderRun=(s,x,z,yaw)=>s.quest?winValue()*(.15*x+.5*fwd(yaw??s.yaw)[0]):0
 /* Chaos closes on the Black Ship; its own side stays between it and the hunters. */
 aims.choir=(s,x,z)=>{
  const q=board.current().ships.find(t=>t.choirShip)
  if(!q||q===s||s.fixed||!alive(q))return 0
  return winValue()*(q.team===s.team?.1:.4)*proximity(s,x,z,q.x+q.quest,q.z,1.5)}
 aims.captive=(s,x,z)=>{
  const t=board.current().holder877||board.current().trader877;
  return s.captive877?180*Math.max(Math.abs(x)/9,Math.abs(z)/6):t?125*proximity(s,x,z,t.x,t.z,.7):0}
 /* Ride beside the comet until the command centre is one move away, take it, then get clear of the enemy. */
 aims.comet=(s,x,z,yaw=s.yaw)=>{
  const g=board.current(),c=g.comet,hub=g.relayPost
  if(!c||s.team!==ATK()||s.low)return 0
  if(s.cometData)return 25*Math.min(6,...g.ships.filter(q=>q.team!==s.team&&alive(q)).map(q=>Math.hypot(q.x-x,q.z-z)))
  if(!hub||!alive(hub))return 0
  const reach=s.base+hub.base,gap=Math.hypot(x-hub.x,z-hub.z)
  if(stayHidden(c,Math.hypot(c.x-hub.x,c.z-hub.z),speedM(s),maxTurns()-g.turn))return besideComet(c,x,z)?winValue():-200*Math.hypot(x-c.x,z-c.z)
  // a ship too close and pointing past it cannot turn onto it next turn
  const ahead=gap<=reach+.02?1:-(Math.sin(yaw)*(hub.x-x)+Math.cos(yaw)*(hub.z-z))/gap
  return winValue()*(1.2*proximity(s,x,z,hub.x,hub.z,reach)+(gap<=reach+.02?.6:.4*ahead))}
 /* Capital ships close on the gate as the last turn nears; escorts only have to stand beside an enemy there. */
 /* Searchers spread over the fields nobody closer is heading for; the Eldar sit in one the enemy can reach. */
 aims.fields=(s,x,z)=>{
  const g=board.current();if(s.fixed||s.low||!g.fields)return 0
  const left=g.fields.filter(f=>!f.done).map(f=>g.terrain[f.at]),near=(q,t)=>Math.hypot(q.x-t.x,q.z-t.z),share=winValue()/haven.fields
  const others=g.ships.filter(q=>q!==s&&q.unit!==s.unit&&alive(q)&&onTable(q)&&!q.fixed)
  if(s.team===ATK())return Math.max(0,...left.map(t=>share*(others.some(q=>q.team===s.team&&near(q,t)<near(s,t))?.35:1)*proximity(s,x,z,t.x,t.z,t.b)))
  return Math.max(0,...left.map(t=>others.some(q=>q.team!==s.team&&near(q,t)<=3)?share*.5*proximity(s,x,z,t.x,t.z,t.b):0))
 }
 /* The searchers bring their guns to bear on the Haven Spire; the Eldar guard it by shooting (its mark below). */
 aims.spire=(s,x,z)=>{
  const t=s.team===ATK()&&!s.low&&!s.fixed&&board.current().ships.find(q=>q.havenBase&&alive(q))
  return t?winValue()*.5*proximity(s,x,z,t.x,t.z,1.5):0}
 /* The patrol makes for the small planet, which wakes the Orks, then closes on the Hulk once it can be seen. */
 aims.heap=(s,x,z)=>{
  if(s.team!==ATK()||s.fixed||s.low)return 0
  const t=board.current().ships.find(q=>q.heap&&alive(q)&&onTable(q))
  return t?winValue()*.5*proximity(s,x,z,t.x,t.z,2):15*Math.min(x,0)-6*Math.abs(z)}
 aims.webGate=(s,x,z)=>{const t=gateOf(board.current().ships);return !t||t.dead||s.fixed||s.low?0:webGate.kept*progress()*(s.escort?.3:1.6)*proximity(s,x,z,t.x,t.z,webGate.hold-.1)}
 aims.pursuit=(s,x,z)=>s.team===ATK()?30*x-Math.abs(z)*3:0
 aims.flagEscape=(s,x)=>s.flag871?-20*x:0
 aims.spy=(s,x,z)=>s!==board.current().arina868?0:s.spy868?100*Math.max(Math.abs(x)/9,Math.abs(z)/6):150*proximity(s,x,z,6,0,2)
 aims.destiny=(s,x,z)=>s.name!=='Destiny'?0:-48*Math.max(0,
   ...board.current().ships.filter(q=>q.team===DEF()&&alive(q)).map(q=>proximity(s,x,z,q.x,q.z,1.5)))
 aims.evade=(s,x,z)=>s.team!==ATK()?0:-55*Math.max(0,
   ...board.current().ships.filter(q=>q.team!==s.team&&alive(q)).map(q=>proximity(s,x,z,q.x,q.z,1.5)))
 aims.dragon=(s,x,z)=>s.team===ATK()?18*(x-s.x)-Math.abs(z)*2:0
 aims.flame=(s,x,z)=>s.cls!=='flame4'?0:-45*Math.max(0,
   ...board.current().ships.filter(t=>t.team===DEF()&&alive(t)).map(t=>proximity(s,x,z,t.x,t.z,1)))
 aims.scans=(s,x,z)=>s.team===ATK()?board.current().ships.reduce((v,t,i)=>v+(t.team===DEF()&&alive(t)&&!s.scan973?.includes(i)?Math.max(0,10-2*Math.hypot(x-t.x,z-t.z)):0),0):0
 aims.adelphia=(s,x,z)=>s.fixed||!board.current().dock1051?0:proximity(s,x,z,board.current().dock1051.x,board.current().dock1051.z,s.team===ATK()?2.5:1.8)*(s.team===ATK()?160:55)
 aims.solar=aim1044
 aims.hive=(s,x,z)=>{
  const t=board.current().ships.find(q=>s.sol971?q.hive971:q.sol971&&alive(q));
  if(!t)return 0;
  const gap=Math.hypot(t.x-x,t.z-z)-s.base-t.base;
  return s.sol971?(gap<=.005?500:0)-26*Math.abs(gap):s.hive971?6*gap:-4*gap}
 aims.prize=goal1075
 aims.infiltration=(s,x,z)=>s.infiltrate1071?infiltrate(s,x,z):0
 aims.intercept=(s,x,z)=>s.team===DEF()?20*x-3*Math.abs(z):0
 aims.deck=(s,x,z)=>s.team===ATK()?Math.max(0,
   ...board.current().ships.filter(m=>alive(m)&&m.deck959).map(m=>120*proximity(s,x,z,m.x,m.z,1.5))):0
 /* Nua'ta needs one creature of each Kraken group within reach. His friends keep out of the swarm's way,
    since losing any of them ends it. */
 aims.mines=(s,x,z)=>{
  const g=board.current();if(s.team!==ATK()||s.low)return 0
  if(!s.mines1388)return -60*g.ships.reduce((n,q)=>n+(q.team!==s.team&&alive(q)&&onTable(q)?proximity(s,x,z,q.x,q.z,1.5):0),0)
  const gap=k=>Math.min(99,...g.ships.filter(q=>q.kr1388===k&&alive(q)&&onTable(q)).map(q=>Math.hypot(x-q.x,z-q.z)))
  const far=Math.max(gap(1),gap(2))
  return far>=99?-80*Math.hypot(x-7.2,z+2):far<=.95?400:-80*far}
 /* The captains keep together and turn toward the rescuer; she wants both of them in reach at once. */
 aims.rescue=(s,x,z)=>{
  const g=board.current(),key=k=>g.ships.find(q=>q.key1388===k&&alive(q)),near=q=>q?Math.hypot(x-q.x,z-q.z):0
  if(s.key1388===4){const far=Math.max(near(key(1)),near(key(2)));return far<=.95?400:-80*far}
  if(s.key1388!==1&&s.key1388!==2)return 0
  return -60*near(key(3-s.key1388))-20*near(key(4))}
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
 /* Each ship gets one try at the station, and only a big crew is likely to win cores. */
 aims.dataCores=(s,x,z)=>{
  const post=board.current().lab779
  return !post||s.escort||s.low||s.fixed||s.denied779||crippled(s)?0:12*s.hp*proximity(s,x,z,post.x,post.z,s.base+post.base)}
 /* One Stabilizer a side is all that scores. */
 aims.stabilise=(s,x,z)=>board.current().pack?.stabilised[s.team]||s.fixed||s.low?0:
  90*Math.max(0,...terr().filter(t=>t.kind==='rift').map(t=>proximity(s,x,z,t.x,t.z,2-s.base+.25)))
 aims.stones=(s,x,z)=>(board.current().stones844||[]).some(b=>segDist(b.x,b.z,b.x+3*Math.cos(b.a),b.z+3*Math.sin(b.a),x,z)<s.base+.1)?-48:0
 aims.cover=(s,x,z)=>cover843(x,z)?0:-12*(Math.hypot(x,z)<=1?3:Math.hypot(x,z)<=3?2:1)
 aims.star=(s,x,z)=>{
  const w=board.current().wreck840;
  return (w&&!w.gone&&w.claim840==null?135*proximity(s,x,z,w.x,w.z,s.base+w.base):0)-shipPts(s)*Math.max(0,1-Math.hypot(x,z)/2)}
 aims.cargoGuard=(s,x,z)=>!s.cargo832?0:-50*Math.max(0,
   ...board.current().ships.filter(q=>q.team!==s.team&&alive(q)).map(q=>proximity(s,x,z,q.x,q.z,1.5)))
 aims.fireship=(s,x,z)=>s.cls==='fire503'?60*Math.max(0,
   ...board.current().ships.filter(t=>t.team===DEF()&&alive(t)).map(t=>proximity(s,x,z,t.x,t.z,.75))):0
 aims.thebes=(s,x,z)=>!s.thebes816?0:-35*Math.max(0,
   ...board.current().ships.filter(q=>q.team!==s.team&&alive(q)).map(q=>proximity(s,x,z,q.x,q.z,1)))
 /* Annual and Light and Darkness: prefer crossing to lining up a gun pass. */
 aims.screen=(s,x,z,yaw)=>{
  if(s.low||s.fixed)return 0
  if(s.freight683){const dir=escapeDirection(s);return dir*x*30+3*dir*fwd(yaw??s.yaw)[0]-Math.max(0,Math.abs(z)-board.depth()+1)*5}
  // Hostages have to be boarded, so there the attackers do close in.
  if(!board.plan().hostages||s.team===DEF())return 0
  const host=!!board.current().host703
  return 24*Math.max(0,...board.current().ships.filter(q=>alive(q)&&!q.low&&q.team===DEF()&&!!q.freight683!==host).map(q=>proximity(s,x,z,q.x+(host?0:1.5),q.z,1.6)))
 }
 aims.haven=(s,x,z,yaw)=>winValue()*havenPull(board.current().ships,s,x,z,fwd(yaw??s.yaw),speedM(s))
 aims.treasure=(s,x,z)=>treasureAim(board.current().ships,s,x,z,proximity)
 aims.convoy=(s,x)=>s.freight683?25*x:0
 aims.grapple=(s,x,z)=>s.team!==ATK()||s.escort?0:Math.max(0,
   ...board.current().ships.filter(q=>q.team!==s.team&&alive(q)&&onTable(q)).map(q=>(q.hp<q.maxHp?80:55)*proximity(s,x,z,q.x,q.z,s.base+q.base)))
 /* Which ships the mission turns on, as a share of a whole win. The other side hunts them and their own side
    shoots whoever threatens them (goalFire.js). Only for goals the victory rules can't price hull by hull. */
 const attacker=q=>q.team===ATK(),freight=q=>q.freight683||q.transport
 const marks={
  arina:q=>q===board.current().arina877?.5:0,
  castellans:q=>attacker(q)&&q.escort?.15:0,
  cargoDefence:q=>freight(q)?.2:0,
  cargoGuard:q=>q.cargo832||q.flag832?.3:0,
  convoy:q=>freight(q)?.2:0,
  daemons:q=>q.spectral66?0:.15,
  depots:q=>q.depot1384?.3:0,
  destiny:q=>q.name==='Destiny'?.5:0,
  dragon:q=>q.cls==='voidDragon4'?.4:attacker(q)?.15:0,
  evade:q=>attacker(q)?.25:0,
  flagEscape:q=>q.flag871?.5:0,
  nebula:q=>q.breaksFree?.5:0,
  narrows:q=>q.narrows?.4:attacker(q)?(q.cls==='dominator'||q.cls==='gothic'?.3:0):q.fixed||q.escort?0:.15,
  tow:q=>q.towedHulk?.5:0,
  norduun:q=>q.norduunCargo?.2:q.grandCruiser?.3:0,
  flagship:q=>q.flag873?.5:0,
  lytan:q=>q.mustLive||q.lytan?.35:0,
  flame:q=>q.cls==='flame4'?.5:0,
  haven:q=>q.homeward?.5:0,
  heap:q=>q.heap?.5:0,
  spire:q=>q.havenBase?.5:0,
  targets:q=>q.marked?.4:0,
  infiltration:q=>q.infiltrate1071?.3:0,
  intercept:q=>hulls1070().includes(q)?.3:0,
  protectors:q=>attacker(q)?.25:0,
  pursuit:q=>attacker(q)?.2:0,
  runner:q=>q.runner882?.5:0,
  screen:q=>freight(q)?.2:0,
  spy:q=>q===board.current().arina868?.5:0,
  thebes:q=>q.thebes816?.5:0,
 }
 // goals with no aim of their own: the scenario's rule row says which ships it turns on
 const mark=q=>marks[board.plan()?.aim]?.(q)||(board.target(q)?.3:board.runs(q)?.2:0)
 function value(s,x,z,yaw){
  const plan=board.plan()
  if(!plan)return 0
  const aim=aims[plan.aim]
  try{
   const v=aim?aim(s,x,z,yaw):0
   return (plan.cards?v+cardValue(s,x,z):plan.visit?v+visitValue(s,z):v)||0
  }catch{return 0}
 }
 /* A mission's own ships are lost to it once they leave, and a runner goes flat out while that costs it nothing. */
 const keeps=s=>!!board.plan()?.stays&&s.team===ATK()
 const bolts=s=>!!board.plan()?.bolt&&!!s.quest
 /* Sprinting blind takes such a ship past its goal, or into the enemy. */
 const strays=(s,x,z)=>keeps(s)&&value(s,x,z,s.yaw)<value(s,s.x,s.z,s.yaw)
 /* a target whose loss would lose the attacker the mission */
 const spares=(m,t)=>m.team===ATK()&&t.cls===board.plan()?.spares
 return {value,mark,keeps,bolts,strays,spares,aims,proximity,cardValue,patrolRisk,infiltrate}
}
