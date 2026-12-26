import {capacityPoints} from './rules.js'
import {dock} from './docks.js'
import {cruiserLimits,encounterLimits} from './rules.js'
import {siegeRules as siege,navigationRules as nav,blockadeRules as line,divisionCount} from './rules.js'
import {lineScenario} from './breaker.js'
import {convoyRules as cargo,cargoPoints,rescueBonus} from './rules.js'
import {stormZone,stationRules,beaconRules,beaconWin,ambushGap,rearGap,reserveFraction} from './rules.js'
import {charter67,port65,portPoints65,divides63,cargoReport,addFreight} from './missions.js'
import {book500} from './freight500.js'

/* Look up the current sheet each time: no state survives a battle. */
const convoy={
 zone:cargo.zone,
 allowed:faction=>faction!=='tyranids',
 async build(g,{fleets:make,defender,defence,value,lists,limit,isAI,ask,names,muster}){
  const fleets=make(),points=value(defence)
  const faction=lists[fleets[defender].list]?.fac
  const spare=limit(defender)-points
  const shop=!isAI(defender)&&spare>=cargo.minSpare&&
   !['eldar','darkeldar','necrons','tyranids'].includes(faction)
  muster(shop?await book500(fleets,defender,Math.ceil(points/cargo.perTransport),spare,ask,v=>g.freight507=v)
   :addFreight(fleets,defender,points,names))
 },
 deploy:(unit,stage,freight)=>freight(unit)===stage.freight,
 carries:ship=>ship.transport,
 cargoGroup:unit=>unit.ships.every(ship=>ship.transport),
 score:(g,escort)=>cargoPoints(cargoReport(g),escort),
 end:g=>!cargoReport(g).live||!!g.cleared266,
 finish(g){g.resultSub+='\n'+cargoReport(g).line},
 async departure(g,s,say,sleep){
  say(s.escaped&&s.noCredit501?'Carrier clear · no cargo VP':s.escaped?
   `${s.name} delivers cargo · +${cargo.delivered} VP`:`${s.name} lost · +${cargo.lost} VP to raiders`,cargoReport(g).line)
  await sleep(.6)
 }
}
const rescue={
 place(g,def,place){
  const s=g.ships.find(q=>q.team===def&&q.cmd)
  if(!s)return
  s.rescue=true
  place(s.unit,{spots:[{s,x:0,z:0}],yaw:def?-Math.PI/2:Math.PI/2})
 },
 soloDeployment:true,
 defenceRoster(b,isEscort){
  const ships=b.adm&&b.units[b.adm.u]?.ships
  if(!b.cmd||ships?.length!==1||isEscort(ships[0]))return 'Rescue: commander on a lone capital ship'
 },
 score(g,escort,points,hurt,hull){
  if(escort)return 0
  let bonus=0
  for(const ship of g.ships){
   if(!ship.rescue||!(ship.dead||ship.off&&!ship.escaped))continue
   const value=points(ship)
   const credited=ship.dead?0:hull(value,false,hurt(ship),ship.disengaged)
   bonus+=rescueBonus(value,ship.dead,credited)
  }
  return bonus
 },
 finish(g){
  const flag=g.ships.find(s=>s.rescue)
  if(!flag)return
  const lost=flag.dead||flag.off&&!flag.escaped
  g.resultSub+='\n'+flag.name+(lost?' lost · double value':flag.escaped?' rescued':' still in action')
 }
}
const defenders=(g,def)=>g.units.filter(u=>u.team===def&&!u.orbit507)
const rear={
 anchored:true,
 reserveError(b,points,pts){
  const rest=b.units.slice(1).reduce((sum,u)=>sum+u.ships.reduce((a,k)=>a+points[k],0),0)
  if(rest<pts*reserveFraction)return `Rearguard: leave at least ${reserveFraction*100}% in units after the first`
 },
 entry:'trap',
 soloDeployment:true,gap:rearGap,
 place(g,def){
  const line=defenders(g,def)
  let outstanding=line.reduce((n,u)=>n+u.pts,0)*reserveFraction
  for(const u of line.reverse()){
   if(outstanding<=0)break
   u.reserve=true
   outstanding-=u.pts
  }
 }
}
const ambush={
 gap:ambushGap,
 restricted:(g,s,def)=>s.team===def&&g.turn===1,
 unload(g,def){for(const s of g.ships)if(s.team===def&&s.mine5)s.mineEmpty46=true},
 place(g,def){
  for(const u of defenders(g,def))for(const s of u.ships){
   for(const w of s.weapons)if(w.torp||w.bays)w.loaded=false
  }
 }
}
const storm={
 zone:stormZone,soloDeployment:true,division:divides63,
 guidance:(u,say)=>say('Warp Storm · '+u.name,'Split capitals and escort groups evenly. Tap a highlighted corner.'),
 recall:g=>!g.storm63,
 finish(g){
  if(!g.storm63)return
  const lost=g.storm63.reduce((sum,b)=>sum+(b.lost?b.count:0),0)
  g.resultSub+='\nStorm · '+g.storm63.length+' return tests · '+lost+(lost===1?' ship lost':' ships lost')
 }
}
const stationZ=g=>g.north65?-stationRules.offset:stationRules.offset
const spaceport={
 guardStarter:true,
 zone:stationRules.zone,station:true,
 setup:(g,api)=>port65(g,api),
 place(g,def,place){
  const s=g.port65
  place(s.unit,{spots:[{s,x:0,z:stationZ(g)}],yaw:g.north65?Math.PI:0,div:0})
  s.moved=true
 },
 blocks:(g,x,z,r)=>Math.hypot(x,z-stationZ(g))<r+stationRules.clearance,
 blocksRing(g,x,z,inner,outer){
  const d=Math.hypot(x,z-stationZ(g))
  return d<=outer+stationRules.clearance&&d>=inner-stationRules.clearance
 },
 points:portPoints65,
 status(g){
  const s=g.port65
  if(!s)return ''
  return (s.dead?'Station destroyed · attacker':'Station · '+s.hp+'/'+s.maxHp+' hull · defender')+' +'+stationRules.bonus+' VP'
 },
 finish(g,surrender,winName,moment){
  if(!g.port65)return
  const dead=g.port65.dead
  g.resultSub+='\nStation '+(dead?'destroyed · attacker':'held · defender')+' +'+stationRules.bonus+' VP'
  if(!surrender)try{moment(dead?'Vesper Station fell':'Vesper Station held',8,4)}catch{}
 }
}
const domination={
 tactics:{aim:'beacons'},
 listDefault:true,
 async setup(g,{d6,play,say,sleep}){
  const chart=g.relay67=charter67(d6())
  g.dice=[{v:chart.n,hit:true}]
  play('dice',.7)
  say('Domination · chart '+chart.n,chart.spots.length+' beacons · hold within 15cm · contested rings score nothing')
  await sleep(1.1)
 },
 finish(g,surrender,winName,moment){
  if(!g.relay67)return
  g.resultSub=g.resultSub.replace('Victory points','Beacon points')+'\nDomination · chart '+g.relay67.n
  if(!surrender&&beaconWin(g.relay67.points))try{moment('Held ten beacon points',8,4)}catch{}
 }
}
const purge={planetPlaced:true,
 attackError(b,{daemon,escort,granted}){
  if(!b.units.some((u,j)=>!daemon(u)&&u.ships.some((c,i)=>!escort(c)&&!granted(j,i)))){
   return 'Exterminatus needs a non-daemonic capital ship'
  }
 },
 listDefault:true,
 formation(team,atk,u,{w,h,right,left}){
  const {approach,depth}=siege
  return [u?.edge76||(team===atk?{x0:-w,x1:-w+approach,z0:-h,z1:h,yaw:right}:
   {x0:-w+depth,x1:w-depth,z0:-h+depth,z1:h-depth,yaw:left})]
 },
 async build(g,{defence,value,fleets,muster,roll,guns,budget,choose}){
  const points=value(defence)
  if(g.hunt1067)guns(g.hunt1067,points)
  else{
   g.defRolls=Array.from({length:Math.ceil(points/siege.perRoll)},()=>roll())
   g.defPts=g.defRolls.reduce((sum,pips)=>sum+siege.perPip*pips,0)+budget(defence)-siege.base
  }
  muster(fleets())
  await choose()
 }
}
const strike={planetPlaced:true,
 tactics:{aim:'strike'},
 listDefault:true,
 formation(team,atk,u,{w,h,right,left}){
  const attack=team===atk
  return [{x0:attack?-w:w-siege.world,x1:attack?-w+siege.depth:w,z0:-h,z1:h,yaw:attack?right:left,div:0}]
 },
 landscape(g,make,add,w){
  const planet=make('planet','large')
  g.strike75=add(planet,w-siege.world+planet.r,0)
 },
 build(g,{attack,defence,value,fleets,lists,names,budget,muster}){
  const fs=fleets(),force=fs[g.atk]
  const n=Math.ceil(value(attack)/siege.perShip)
  const ships=Array.from({length:n},(_,i)=>['transport',names[i]||'Pilgrim '+(i+1)])
  if(lists[force.list]?.fac!=='tyranids')while(ships.length){
   const name=ships.length>siege.group?'Pilgrim vanguard':'Pilgrim convoy'
   force.units.push({name,ships:ships.splice(0,siege.group)})
  }
  g.defPts=budget(defence)
  g.bp75=0
  muster(fs)
 }
}
const navigate={
 defenderDefault:true,
 async build(g,{defence,value,fleets,defender,muster,freight}){
  g.convoy98=value(defence)
  muster(await freight(fleets(),defender,nav.count,nav.budget-g.convoy98))
 }
}
const escalation={
 listDefault:true,
 divisions:true,
 tooSmall:b=>b.units.length<divisionCount,
 async first(g,a,b,{ask,isAI,layout,open}){
  const who=a>b?0:1
  const first=isAI(who)?1-who:await ask({title:'You won the roll',body:'Last contact placed deploys first.',
   yes:'PLACE FIRST',no:'SECOND'})?who:1-who
  await open(g,first,{ask,isAI,layout})
  return 1-first
 }
}
async function stations(g,{def,roll,say,sleep}){
 g.blockCol=new Map()
 const names=['left','middle','right'],said=[]
 for(const u of g.units.filter(q=>q.team===def)){
  const v=roll(),column=Math.floor((v-1)/2)
  g.blockCol.set(u,column)
  said.push(`${u.name} ${v}: ${names[column]}`)
 }
 say('The blockade rolls for its stations',said.join(' · '))
 await sleep(1.6)
}
const blockade={
 stations,runner:()=>true,
 breakthrough:(s,p,atk,h)=>s.team===atk&&(atk===0?p.z< -h+line.exit:p.z>h-line.exit),
 escortVP(u,points,fallen,fraction){
  const escaped=u.ships.reduce((sum,s)=>sum+(s.escaped&&!s.dead?Math.max(0,points(s)-fallen(s)):0),0)
  return u.ships.filter(s=>s.dead).length*2>=u.ships.length?fraction(escaped,4):escaped
 }
}
const daemon131={
 muster:'blockade',
 attackLabel:'RUNNERS',
 ...blockade,
 defenceList:list=>['incursion','crusade13'].includes(list),
 async stations(g,api){
  const counts=Array(line.columns).fill(0)
  g.daemonVP=0
  for(let i=0;i<line.mines;i++){
   const col=Math.floor((api.roll()-1)/2),j=counts[col]++
   const x=(col-1)*line.span+j%line.row-2
   const z=(g.atk?1:-1)*(api.h-line.inset-line.inset*Math.floor(j/line.row))
   api.mine(api.def,x,z,'daemon')
  }
  await stations(g,api)
 },
 points:(g,team)=>team===g.atk?g.daemonVP||0:0,
 finish(g){
  const vp=g.daemonVP||0
  g.resultSub+='\nMines cleared: '+vp/line.mineVP+' · +'+vp+' VP'
 }
}

const clash={
 noPlanetSupport:true,
 libraryError:b=>b.cmd?'No commanders in Cruiser Clash':null,
 offersList:(team,list,{cruisers})=>cruisers({list,team}).length>0,
 noRefits:true,noAdmiral:true,damageOnly:true,customMuster:true,
 starter(team){
  const ship=team?'carnage':'lunar'
  return {team,cmd:false,units:Array.from({length:cruiserLimits.starter},()=>({ships:[ship]})),adm:null}
 },
 pick(b,list,{eligible,brood,costOf,buildPts}){
  const d={list,team:b.team,units:[],adm:null,cmd:false}
  const ships=eligible(d)
  if(!ships.length)return null
  if(brood(d)){
   for(const ship of ships)if(buildPts(d)+costOf(d,ship)<=cruiserLimits.brood)d.units.push({ships:[ship]})
  }else{
   const count=Math.max(1,Math.min(cruiserLimits.maxShips,b.units.length))
   d.units=Array.from({length:count},()=>({ships:[ships[0]]}))
  }
  return d
 },
 cruisers(B,pts,{brood,eligible,SC,costOf,enemy}){
  if(brood(B)){
   const hulls=B.units.flatMap(u=>u.ships);
   if(hulls.some(c=>!eligible(B).includes(c)))return 'Tyranids · capital ships only, no Proteus';
   if(hulls.filter(c=>c==='charybdis').length>1)return 'One Charybdis at most';
   if(B.cmd||B.inq||B.units.some(u=>u.up?.length||u.tk||u.yard))return 'No upgrades or rerolls in Tyranid Clash';
   return pts>cruiserLimits.brood?'Tyranids · 750 points maximum':'';
 }
  const n = B.units.reduce((a, u) => a + u.ships.length, 0); if (n > cruiserLimits.maxShips) return "4 cruisers at most";
    if(B.units.some(u=>u.ships.some(c=>!(B.list?eligible(B):SC().roster[B.team]).includes(c)||costOf(B,c)>cruiserLimits.price)))return 'Clash · cruisers up to 185 only';
  if(enemy&&!brood(enemy)&&enemy.units.reduce((a,u)=>a+u.ships.length,0)!==n)return 'Clash · match cruiser counts'
  if(B.cmd)B.cmd=false
 }
}
function breakthrough(ships,flag,atk,crippled){
 return flag&&flag.offDef&&!crippled(flag)&&ships.some(q=>q!==flag&&q.team===atk&&!q.escort&&q.offDef)
}
const chance={
 offersList:(team,list,{encounter})=>!!encounter(team,list),
 substitute:(team,atk,fac,ships)=>team===atk&&fac==='tau'&&ships.includes('blackstone'),
 minZone:4,rollZone:v=>v<=3?4:5,
 decisive:(g,f,atk,crippled)=>f?.dead||breakthrough(g.ships,f,atk,crippled),
 flagResult(flag,{ships,attacker,crippled}){
  const stopped=flag&&(flag.dead||crippled(flag))
  if(!stopped&&!breakthrough(ships,flag,attacker,crippled))return
  const name=flag.name
  if(flag.dead)return {winner:1-attacker,heroic:true,
   reason:`the ${name} is destroyed: a heroic victory for the patrol`,moment:`Brought down the ${name}`}
  if(stopped)return {winner:1-attacker,reason:`the ${name} is crippled: the invasion is stalled`,
   moment:`Crippled the ${name}`}
  return {winner:attacker,reason:`the ${name} breaks through the patrol's edge`,moment:`The ${name} broke through`}
 },
 customMuster:true,runner:(g,s)=>!s.escort,pull:encounterLimits.pull,
 patrol(B,{DEF,ATK,LIMIT_,isBB,isFort,buildPts,starter,eligible,short,classes,value}){
    const all=B.units.flatMap(u=>u.ships)
    if(B.list==='hivefleet'&&(B.team===DEF()||LIMIT_(B.team)<encounterLimits.proteus))return B.team===DEF()?'No patrol starter · required Hive Ship is a battleship':'No invasion starter · Proteus requires 2000, limit '+LIMIT_(B.team)+' · Charybdis below flagship minimum';
    if(B.team===DEF()&&B.list==='bakka'){const min=buildPts(starter(B.team,'bakka'));if(min>LIMIT_(B.team))return 'No patrol starter · '+min+' points needed · limit '+LIMIT_(B.team)}
    if(B.team===DEF()&&B.list==='kabal5'&&buildPts(starter(B.team,'kabal5')||B)>LIMIT_(B.team))return 'No patrol starter · Mortalis, 3 cruisers and 12 escorts exceed '+LIMIT_(B.team);
    const q=eligible(B),flag=B.units[B.adm?.u]?.ships[B.adm?.s];
    if(!B.cmd||!q.flags.includes(flag)&&!q.candidates.includes(flag))return 'Assign command to '+q.flags.map(short).join(' or ');
    if(B.team===ATK()){
      if(all.some(c=> (isBB(c)||isFort(c))&&c!==flag))return 'Only the flagship can be a battleship';
      if(flag!=='blackstone'&&classes[flag].hp<=encounterLimits.hits){const v=value(B,flag);if(v<encounterLimits.value)return 'Flagship · '+v+'/500 incl. command and fittings, or 13+ hits'}
    }
    if(B.team===DEF()&&!q.regular.includes(flag)&&all.filter(c=>q.flags.includes(c)).length>1)return 'Patrol · only one senior cruiser, the flagship';
    if(all.some(c=>!q.roster.includes(c)))return 'Ship not eligible for this patrol or invasion';
    if(all.filter(c=>isBB(c)||isFort(c)).length>1)return 'Only the flagship can be a battleship';
    if(all.filter(c=>q.regular.includes(c)).length-Number(q.regular.includes(flag))<(B.team===ATK()?1:2))return B.team===ATK()?'Flagship plus a cruiser required':'Flagship plus two regular cruisers required';
  
 },
 rank(B,cmdOf,commandMenu,buildWhy){
  if(cmdOf(B).ld<encounterLimits.leadership){
    for(const [rank,c] of commandMenu(B).entries())if(c.ld>=encounterLimits.leadership){
      const candidate={...B,rank};
      if(cmdOf(candidate).ld>=encounterLimits.leadership&&!buildWhy(candidate,true))return 'Flagship · choose Ld9+ command within budget';
    }
  }

 }
}

// Tactica Voidis p82 reverses the ordinary trap roles.
const flagshipTrap={
 entry:'trap',soloDeployment:true,flagshipTrap:true,
 place(g,def,placeUnit){
  const force=g.units.filter(u=>u.team!==def&&!u.orbit507)
  const lead=force.find(u=>u.ships.some(s=>s.cmd))||force.find(u=>!u.escort)||force[0]
  if(!lead)return
  for(const u of force)if(u!==lead)u.reserve=u.relief=true
  const ships=lead.ships.slice().sort((a,b)=>Number(!!b.cmd)-Number(!!a.cmd))
  const gap=2*Math.max(...ships.map(s=>s.base))+.02
  placeUnit(lead,{yaw:-Math.PI/2,div:0,spots:ships.map((s,i)=>({s,x:0,z:Math.ceil(i/2)*gap*(i%2?1:-1)}))})
 },
 trapBonus:g=>g.units.reduce((sum,u)=>sum+(u.relief&&!u.reserve&&u.placed?u.pts/4:0),0)
}
const bait={
 entry:'trap',
 soloDeployment:true,
 fleeing:(team,def)=>team===def,
 defenceHint:'the fleeing ship in the middle, facing the short edge ahead',
 openingError(b,def,points){
  if(b.team===def&&b.units[0]?.ships.reduce((a,c)=>a+points[c],0)>250)
   return 'the fleeing ship or squadron (your first) is 250 points at most'
 },
 reserves(g,def){
  g.units.filter(u=>u.team===def&&!u.orbit507).forEach((u,i)=>{
   if(i)u.reserve=true
   else u.bait=true
  })
 }
}
const raid={
 gap:20,defenceHint:'every ship facing the same edge, 20cm clear of the edges',
 async markTarget(g,def,say,sleep){
  const pk=g.ships.find(s=>s.team===def&&s.cls==='pk102')
  if(pk){g.target528=pk;say('Raiders · Planet Killer','Cripple the Planet Killer to win');await sleep(1)}
 }
}
const docks={
 tactics:{aim:'shipyards'},
 soloDeployment:true,shipyards:dock,besiege:(team,atk)=>team===atk,
 valid:dock.valid,defenderList:list=>list!=='hivefleet',
 forceOut:(atk,def)=>atk,
 finish(g,surrender,winName,moment){
  if(surrender)return
  dock.finish(g,winName)
  if(dock.report(g).won)try{moment('The orbital yards fall',8,4)}catch{}
 }
}
const pelu={
 libraryError:()=>'Scenario supplies its own fleets',
 entry:'orkWave',
 tactics:{aim:'moonRing'},
 presetBrief:true,attackLabel:'ORKS',startLabel:'PELUCIDAR ▸',
 unlimited:true,noSalvage:true,
 forceOut:(atk,def)=>def,
 mine:(add,m,k)=>add(m,k<2?-6:6,k%2?-3:3),
 marginResult(g,mine,theirs,def,atk,winName,play,done){
  const lead=(mine-theirs)*(def?-1:1),winner=lead>=2000?def:atk
  g.result=g.auto?winName(winner)+' WINS':winner?'DEFEAT':'VICTORY'
  g.resultSub='Pelucidar · Navy margin '+lead+' / 2000 VP'
  g.busy=false;play(winner?'lose':'win');done(mine,theirs,true)
 }
}
const assault={planetPlaced:true,
 tactics:{aim:'planetAssault'},
 planetAssault:true,fortOption:true,
 groundEnd(g,alive,need){
  const up=k=>g.ships.some(s=>s.team===k&&!s.fixed&&alive(s))
  return (g.ap??0)>=need||!up(0)||!up(1)
 }
}
export const groundEnd=assault.groundEnd
function convoyRun(required){
 return {
  deliveryGoal:required,
  raiderScore:required*2-1,
  runResult(g,surrender){
   const n=cargoReport(g).capacity
   g.resultSub=`${n}/${g.holds517||6} delivered · ${n>=required?'Convoy':'Raiders'} ${n===1||n===2?'marginal ':''}win`
   if(g.cleared266)g.resultSub='Convoy wins · no attackers or contacts remain'
   if(surrender)g.resultSub='Convoy run conceded'
  }
 }
}
const hidden={...convoyRun(2),startLabel:'RUN CONVOY ▸',
 libraryError:(b,atk)=>b.team===atk?'Random contacts from the attacking list':null,
 capacityLimit:(holds,attack)=>attack?undefined:capacityPoints(holds),
 fixedPatrol:b=>b.list==='harvest'?{...b,cmd:true,rank:3,adm:{u:0,s:0},
  units:[{ships:['shroud']},{ships:['jackal','jackal']}]}:null
}
const gauntlet={...convoyRun(3),capacityLimit:capacityPoints}
export const defaultRunResult=hidden.runResult
const fleet={
 library:true,highDeploy:true,listDefault:true,
 legacyMap(mask,add){
  for(let i=0;i<24;i++)if(mask&(1<<i)){
   add({kind:'rocks',a:.72,b:.44,rot:0,dims:'14 × 9cm'},(i%8-3.5)*2.13,Math.floor(i/8)*2.18-2.18,true)
  }
 }
}
const mach={planetKillerDuel:true,presetBrief:true,attackLabel:'CHAOS',startLabel:'MACHARIA ▸'}
const engage={formationChoice:true}
const iyanden={planetPlaced:true,
 tactics:{aim:'planetAssault'},webway:true,defenderList:list=>list==='craftworld'}
const alien135={gap:10,clearCentre:true,
 entry:'wing',standardSetup:true,alliedWing:true}
const surprise136={defenderPlacesGuards:true,
 entry:'alert',standardSetup:true,ambushed:true,listDefault:true}
const reserveLimit=500,minePrice=5
const parol132={
 entry:'trap',
 attackLabel:'ORKS',
 chaseList:(team,atk,list,navy)=>team===atk?list==='greentide':navy.includes(list),
 chaseError(b,atk,def,{navy,isEsc,kindOf,costOf,buildPts}){
  if(b.team===atk&&b.list!=='greentide')return 'Green Tide pursues'
  if(b.team!==def)return
  if(!navy.includes(b.list))return 'Imperial Navy pursued'
  const keys=b.units.flatMap(u=>u.ships).filter(x=>isEsc(x)||kindOf(x)==='lc')
  const n=keys.reduce((a,c)=>a+costOf(b,c),0)
  if(!n||n>250)return 'Pursued: 1–250 pts of light cruisers or escorts'
  if(buildPts(b)-n>reserveLimit)return 'Reserves: 500 pts maximum'
 },
 chaseStarter(team,def){
  const d=team===def
  const units=d?['dauntless','dauntless','dictator','dictator'].map(c=>({ships:[c]})):
   [{ships:['killkroozer']},{ships:['killkroozer']},{ships:Array(5).fill('onslaught')}]
  return {team,list:d?'gothic':'greentide',cmd:true,adm:{u:d?2:0,s:0},units}
 },
 async layTrap(g,def,{kindOf,isAI,ask,orbitalMine}){
  let room=reserveLimit
  for(const u of g.units.filter(u=>u.team===def&&!u.orbit507)){
   if(u.escort||kindOf(u.ships[0].cls)==='lc')u.bait=true
   else {u.reserve=true;u.parol132=true;room-=u.pts}
  }
  let n=Math.max(0,Math.min(6,Math.floor(room/minePrice)))
  while(n&&!isAI(def)&&!await ask({title:'Orbital mines · '+n,
   body:'Orks earn '+minePrice*n+' VP immediately.',yes:'LAY MINES',no:'ONE LESS'}))n--
  g.pMines=minePrice*n
  for(let j=0;j<n;j++)orbitalMine(def,3+2.25*(j%2),(j%2?-1:1)*(.9+Math.floor(j/2)*1.7),'orbmine')
 },
 trapBonus(g){
  const arrived=g.units.filter(u=>u.parol132&&!u.reserve)
  return (g.pMines||0)+Math.floor(arrived.reduce((a,u)=>a+u.pts,0)/2)
 }
}
const conquest={tactics:{aim:'conquest'},orbitControl:true,pointsLabel:'Intact fleet in orbit'}
const snake={flagshipHunt:true}
export const RANGE_SCENARIO='fan80102'
/* Fan sheets whose rules the engine asks about by name, never by number. */
const sheetFlags={
 fan10201:{damageOnly:true,noPlanetSupport:true},
 fan10206:{damageOnly:true,noPlanetSupport:true},
 fan10131:{oppositeStrips:true},
 fan10246:{freeEdgeEntry:true},
 fan70206:{strictReload:true},
 fan70126:{rolledThird:true},
 fan80126:{stations,rolledThird:true},
 fan80101:{entry:'timelost',forceOut:(atk,def)=>def,unlimited:true,noSalvage:true,gap:20},
 fan80106:{highFirst:true,foeGap:50,chartedField:true},
 fan20106:{entry:'trap',soloDeployment:true,stationTrap:true,reserves(g,def){for(const u of g.units)if(u.team===def&&!u.orbit507)u.reserve=true}},
 fan30002:{beaconFromRight:true,hiddenAttack:true},
 fan30003:{beaconFoeSecond:true},
 fan50026:{prey:true},
 fan50002:{cornerPair:true,soloDeployment:true},
 fan80121:{anyEdge:1,soloDeployment:true},
 fan80201:{anyEdge:1.5,soloDeployment:true},
 fan50036:{ring:true,hubScored:true,anyEdge:2,launchCap:{stands:6,per:750},cruisersPer:750},
 fan80026:{secondSalvo:true},
 fan50116:{ring:true,stationHub:true},
 fan60106:{attackerFarEdge:true},
 fan70106:{prey:true,escortsOnly:true},
 fan70116:{beaconFoeSecond:true,beaconOpenEntry:true},
 fan90016:{relicHunt:true},
 fan90066:{beaconFoeSecond:true}
}
export const SCEN_HOOKS={...sheetFlags,fan40202:{allowed:faction=>faction!=='tyranids',defenceHint:'Convoy and leaders · rearguard on turn two'},fan30006:{stations,rolledThird:true,
  // Voidis p80: first edge crossed, not the end of the plotted move.
  runnerExit(p,w,h){
   const path=p.pts||[]
   for(let i=1;i<path.length;i++){
    const [x,z]=path[i-1],[a,b]=path[i]
    if(b< -h&&z>=-h)return Math.abs(x+(a-x)*(-h-z)/(b-z))<=w
    if(Math.abs(a)>w||b>h)return false
   }
   return !path.length&&p.z< -h&&Math.abs(p.x)<=w
  }
 },fan20201:flagshipTrap,conquest,snake,fleet,mach,engage,iyanden,alien135,surprise136,parol132,bait,raid,docks,pelu,assault,hidden,gauntlet,clash,chance,purge,strike,navigate,escalation,blockade,daemon131,convoy,breaker:lineScenario,rescue,ambush,rear,spaceport,storm,domination}
const empty={}
export const scenarioRules=g=>SCEN_HOOKS[g?.scen]??empty
export const sheetsWith=flag=>Object.keys(SCEN_HOOKS).filter(k=>SCEN_HOOKS[k][flag])
