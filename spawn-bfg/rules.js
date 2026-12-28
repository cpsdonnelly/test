/* Mat distances in metres. XR core 17–18, 25. */
export const BM=.07, TR=.11, WR=.1, waveWidth=2*WR
export const contactSlack=.001, sweepEpsilon=1e-7
export const waveContact=radius=>radius+WR
export const shipContact=base=>waveContact(base)+contactSlack
export const mineContact=WR+.1, hiddenContact=WR+.15
export const recoveryContact=base=>waveContact(base)+2*contactSlack
export const dropContact=radius=>waveContact(radius)+1e-6
export const flightBlast=BM+WR+sweepEpsilon
export const torpBlast=BM+TR*.6, interception=WR+TR*.6
export const salvosMeet=(dx,dz)=>Math.hypot(dx,dz)<=2*TR
export const hazardRoll=kind=>kind==='seeking'?5:6
export const hazardSurvival=kind=>(hazardRoll(kind)-1)/6
/* Lances and nova cannon in low orbit need this to find a shot (XR p.54). Ground defences don't roll. */
export const lowOrbitFire=4
export const shortHoloPass=5/6, reinforcedSave=5/6
export const runMin=20, runMax=40, aimRange=90
export const torpedoSpeed=faction=>faction==='tau'?runMax:faction==='tyranids'?runMin:30
export const straightRun=(faction,kind)=>faction==='tyranids'?runMin:kind==='sb'?runMax:torpedoSpeed(null)

/* First-leg allowances are separate from faction cruise speed. A guided
   run is selected afterwards, from the legal missile lengths. */
export const launchReach=(faction,kind)=>kind==='sb'?runMax:torpedoSpeed(faction)
export const openingRun=(faction,kind,rail)=>straightRun(faction,kind)+(rail?10:0)
export const guidedRun=(distance,lengths)=>distance>4.3
  ? lengths.find(n=>n>=Math.round(distance/.1)-15)||runMax : runMax

/* XR craft speeds in game cm. Keep carrier overrides ahead of type. */
export const craftTypes={
 T:{name:'torpedo bomber',speed:20}, O:{name:'fighta-bommer',speed:25},
 F:{name:'fighter',speed:30}, B:{name:'bomber',speed:20},
 A:{name:'assault boat',speed:30}, G:{name:'gun-cutter',speed:20}
}
export const isHawkCarrier=s=>!!s?.storm270||s?.hawk34||s?.faction==='marines'&&s?.cls!=='va480'
export function craftSpeed(k,s){
 if(isHawkCarrier(s))return s.wings?30:20
 if(s?.faction==='tyranids')return 15
 if(k==='F'&&s?.faction==='tau')return 25
 return craftTypes[k]?.speed??30
}

/* Convoy: existing fleet and freight allowances. */
export const convoyRules={zone:4,minSpare:20,perTransport:100,delivered:100,lost:50}
export function cargoPoints(report,escort){
 return escort?convoyRules.delivered*report.saved:convoyRules.lost*report.lost
}

/* XR Line Breaker. The fixed duel uses the standard platform mix. */
export const lineRules={zone:4,price:30,interval:200,attack:1000,clearance:.26,edge:.01,
 mix:['wplat','lplat','otorp','lplat','wplat']}
export const platformCount=points=>Math.ceil(points/lineRules.interval)
export const lineAllowance=lineRules.attack-lineRules.price*lineRules.mix.length
export function breachReport(lost,exit,count=lineRules.mix.length){
 return {won:lost===count&&exit,lost,exit,line:`Platforms ${lost}/${count} · Capital ${exit?'through':'must cross'}`}
}

/* Rescue. Regular hull scoring has already run; add only the difference. */
export const rescueBonus=(points,destroyed,credited)=>destroyed?points:2*points-credited
export const flagshipRestricted=(s,turn)=>s.rescue&&turn===1

/* XR tournament and raid sheets. Preserve the two contact tolerances. */
export const beaconRules={goal:10,radius:1.5,squared:2.250001,duelRadius:1.500001}
export const beaconWin=points=>Math.max(...points)>=beaconRules.goal
export const stationRules={zone:3,clearance:1.17,bonus:250,offset:1}
export const stormZone=5,ambushGap=20,rearGap=10,reserveFraction=.25

/* XR assault musters and blockade deployment, in table metres. */
export const siegeRules={perRoll:500,perPip:10,base:200,world:4.5,group:5,perShip:100,depth:3,approach:1.5}
export const navigationRules={count:10,budget:1000}
export const blockadeRules={mines:10,columns:3,span:6,row:5,inset:1.5,exit:.4,mineVP:10}
export const divisionCount=5

/* XR Cruiser Clash and Chance Encounter, existing roster limits. */
export const cruiserLimits={maxShips:4,price:185,brood:750,starter:3}
export const encounterLimits={hits:12,value:500,leadership:9,proteus:2000,pull:.5}

/* Existing fan sheet limits. The entry-selected Tau crossing uses the segment tolerance. */
export const edgeSlack=.05, crossingSlack=.00001
export const deliveryGoals={
 30:{transports:true},40:{secret:true},80:{need:5,draw:3},97:{goods:true},
 126:{ledger:true,wait:true},138:{need:2,wait:true,decided:true},
 165:{},154:{},187:{need:2,wait:true,graded:true},196:{need:3,running:true},
 207:{percent:66,full:75,loss:50,wait:true}
}
export const sheetLimits={wing:5,heroes:2,daemonships:4,turn:8,hunt:10,
 landedDraw:800,landedWin:1500,safe:750,depots:3,lead:.1,breachesDraw:4,breachesWin:7}

/* Preserved fan table defaults and six-cell raider field. */
export const sheetTable={zone:3,armed:6,runningTurns:10,
 grid:{cells:6,columns:3,spacing:6,inset:1.5,spread:3,threshold:4}}

/* Crown Belt. Each row is name, leadership, hulls, optional mission role. */
export const crown={price:30,dockPoints:90,
 attack:[['Chaos Eternus',8,['acheron']],['Blood Scythe',8,['devastation']],
  ['Eternal Suffering',7,['devastation']],['Blood Singers',6,['infidel','infidel','infidel','iconoclast']]],
 defence:[['Lourdes Divina',7,['dictator']],['Just Cause',6,['endeavour']],
  ['Macedon',9,['dauntless']],['Ghost Wing',8,['sword','sword','sword']],['Adelphia',7,['wplat'],'dock']]
}

/* Incoming divisions, patrols and orbital reinforcements use the slowest ship.
   Support and repeated failed attempts belong to the particular arrival type. */
export function arrivalTarget(speed){return speed<=20?5:speed<30?4:3}
export const reserveSpeed=ships=>Math.min(...ships.map(s=>s.speed))
export const dockArrival=(speed,failures)=>Math.max(1,arrivalTarget(speed)-Math.floor(failures/2))
export const orbitInstallation=s=>!!s.dockStation||s.cls==='city496'||s.cls==='nest494'||
 s.cls==='security489'||s.cls==='dormant490'
/* Stations that fall towards the planet on an Orbit Lost critical. */
export const losesOrbit=s=>orbitInstallation(s)||s.cls==='rig495'
export const signalRules={support:3,bonus:2,exclusion:6,shoal:1}
export const trapRules={advanceCm:30,promptLimitCm:120,commitTurn:3,threatCm:45}
export const edgeAdvance=turn=>Math.max(0,turn-1)*trapRules.advanceCm

/* Existing fleet limits. The escort points ceiling applies only at Thebes. */
export const escortRules={min:2,max:6,points:250}
export const guardBudget=850
export const capacityPoints=(holds,roundUp=false)=>(roundUp?Math.ceil:Math.floor)(holds/2)*100

/* Existing Tau boarding thresholds and Slot contact complements. */
export const boardingGoal={wins:3,capitals:2}
export const supplyThreshold=s=>s.sheva724?3:4
export const searchHull='castellan'
export const slotRules={craft:4,bombers:3,standard:1,extended:2}
export const slotCapacity=extended=>{
 const sides=extended?slotRules.extended:slotRules.standard
 return {B:slotRules.bombers,T:sides,F:sides}
}
export const slotFlights=extended=>{
 const {B,T,F}=slotCapacity(extended)
 return B+T+F
}
export const withdrawalLimit=10

/* Shared with saved-position validation. Keep original wire field names. */
export const placementSlack=.00001,tombEdge={gap:.05,spanSlack:.0001,gapSlack:.001}
export const slotContact={x:-5.1,rows:[-3,-1,1,3]}
export const signalMask=g=>g.real1242??(15^(1<<(g.blank1152??3)))
// Antioc II, Magazine 8 pp5–6. Planet Killer 1 pp21–22, not the XR pirate.
export const prototypeHulls=['dauntless','slaughter','etherPrize','shadow']
export const prototypeAllowed=k=>prototypeHulls.includes(k)||k==='fra509' // legacy saves
export const etherPrize={title:'Fra’al Battlecruiser',kind:'bb',fac:'fraal',hp:8,large:true,ponderous:true,pivot:15,speed:20,turn:45,shields:3,armor:5,armorFront:5,turrets:3,regenerateHull:true,weapons:[
 {name:'Prow Lances',lance:2,range:45,arc:'front',mount:'prow'},
 {name:'Dorsal Lances',lance:3,range:45,arcs:['left','front','right'],mount:'dorsal'},
 {name:'Ether Cannon',ether:true,lance:2,range:60,arc:'front',mount:'prow'}]}
export function etherNeed(t){return t.holo?5:['eldar','darkeldar','craftworld'].includes(t.faction)?3:1}
export function etherRoll(t,v){const need=etherNeed(t);return {v,need,hit:v>=need,warp:true,ether:true,overload:need===1&&v>t.shields}}
export function hullRepairs(s,successes){return s.regenerateHull?Math.min(successes,s.maxHp-s.hp):0}
export const hiveBayLimit=8, cacheCount=16
export const launchBays=s=>(s.weapons||[]).reduce((m,w)=>m+(w.bays||0),0)
export function hiveBays(g){return g.ships.reduce((n,s)=>s.team===g.atk?n:n+launchBays(s),0)}
export const guidusGroups=[{name:'Green',count:3,ld:7},{name:'Gray',count:3,ld:6},{name:'Blue',count:5,ld:5},{name:'Upsalla',count:2},{name:'St. Helena',count:4}]
export function guidusManifest(){const out=[],add=(name,ld,cls='transport',value=10)=>out.push({name,ld,cls,value})
 for(const {name,ld,count} of guidusGroups.slice(0,3)){
  for(let i=0;i<count-1;i++){const hidden=i===1&&name!=='Blue';add(name+' '+(i+1),ld,hidden?'decoy502':'transport',hidden?0:10)}
  add(name+' · Armed',ld,'armed500')}
 for(const n of [1,2])add('Upsalla '+n,8,'clip500',30)
 add('St. Helena',7,'fuelTanker',20);add('Via Lactis',6,'starLiner',20);add('Tender Pontifex Ironika',5,'forgeTender',30);add('Dawntreader',6,'bulk500',20)
 return out}


// Project Distant Darkness I, pp.26,38. Marker fire is a single independent die,
// not a lance. The printed Barracuda override is on its gun, not Garit's armour.
export const markerHit=6, markerColumn=4, shuttleJinx=4
const markerGun=(name,direct,voice)=>({name,direct,voice,range:15,arcs:['front','left','right','rear']})
const marker=(token,title,speed,gun,shuttle=false)=>({
 token,title,speed,escort:true,fac:'tau',hp:1,shields:0,turrets:0,armor:markerHit,
 armorFront:markerHit,armorRear:markerHit,pivot:0,turn:360,markerRadius:WR,
 jinxSave:shuttle?shuttleJinx:0,weapons:gun?[gun]:[]
})
export const markerTypes={
 lytanShuttle:marker(1,'Ly’tan · Shuttle',15,null,true),
 garitShuttle:marker(2,'Garit · Shuttle',20,markerGun('Small railgun',6,'rail'),true),
 barracudaMarker:marker(3,'Barracuda',25,markerGun('Barracuda guns',5,'tau'))
}
export const markerTag=s=>s.jinxSave?'◇ '+s.name+' · SHUTTLE · '+s.jinxSave+'+':'▸ '+s.name
export const directLabel=w=>'D6 · '+w.direct+'+'
export const directShot=(w,v)=>({v,need:w.direct,hit:v>=w.direct,direct:w.name})
export const directChance=w=>(7-w.direct)/6
export const markerPass=s=>s.jinxSave?(s.jinxSave-1)/6:1
export const markerSize=[.31,.22,.31]
export const warpContact=4

// Project Distant Darkness, Revival 11, 15. Deployment instructions override
// the initial placement option, not the drive itself.
export const driveFailure=4
export const warpEntries={
 mapped:{first:1},
 edge:{first:1,edge:true},
 reserve:{first:2,delay:true},
 deployed:{first:2}
}
// Revival, Advanced Missile System. A disabled mount contributes no lane.
// Provisional: only intact remaining output splits; never round up per bank.
export function missilePlans(banks,crit,total){
 const parts=Object.keys(banks).filter(k=>!crit[k]).map(k=>banks[k])
 if(parts.length<2||parts.reduce((a,b)=>a+b,0)!==total)return []
 return parts.length===3?[[parts[0]+parts[1],parts[2]],parts]:[parts]
}
export function emissarySystems(stealth){
 const rail=mount=>({name:'Railgun battery',mount,range:stealth?30:45,fp:2,arc:'front'})
 return {pts:stealth?150:130,speed:25,defl:true,armorFront:6,turrets:stealth?1:2,
  skin79:stealth?"mantisDive":"marauderVolley",advancedMissiles:!stealth,integrated890:true,warpDrive:stealth,title:stealth?'Mantis Emissary':'Marauder Emissary',
  weapons:[...(stealth?[rail('port'),rail('starboard')]:[rail('prow')]),
   {name:'Gravitic missiles',mount:'prow',arc:'front',...stealth?{}:{banks:{prow:3,port:2,starboard:2}},torp:stealth?3:7,speed:30,loaded:true},
   {name:'Barracuda',bays:1,mount:'dorsal',decks45:{dorsal:1},arc:'front',loaded:true}]}
}

// Warp Rift 15 pp.7,10–12: unupgraded Terran fittings in the 250 pt wing.
// #59 p.31 prescribes a ceiling, not a roster. Keep the formations distinct
// from the hull book; no Imperial classes or post-muster swaps.
const diaspora={fac:'diasporex',ldt:[7,7,8,8,9,9],navigation:10,withdrawBonus:1,
 antiBoarding:1,armor:5,armorFront:5,shields:1,turrets:1,hp:1,turn:90,speed:25,pivot:0,escort:true}
const terranGuns=()=>({name:'Hull battery',arcs:['left','front','right'],fp:2,range:30})
const terranLance=()=>({name:'Prow lance',mount:'prow',arc:'front',range:30,lance:1})
const terranTubes=()=>({name:'Prow torpedoes',mount:'prow',arc:'front',range:30,speed:30,torp:2,loaded:true})
const picket=(rig,title,...weapons)=>({...diaspora,rig,title,pts:40,weapons})
const mercury=(rig,title,weapon)=>({...diaspora,rig,title,pts:35,armor:4,armorFront:4,speed:30,contactRelay:true,weapons:[weapon]})
const heavy=(rig,title,mixed)=>({...diaspora,rig,title,pts:170,hp:8,turn:45,pivot:10,speed:20,escort:false,shields:2,turrets:2,
 weapons:[...['left','right'].flatMap((arc,i)=>{
  const mount=i?'starboard':'port'
  return [{name:mount+' lances',arc,mount,range:45,lance:mixed?2:4},
   ...mixed?[{name:mount+' battery',arc,mount,range:45,fp:6}]:[]]
 }),{name:'Dorsal lance',mount:'dorsal',arcs:['left','front','right'],range:30,lance:1},
 {name:'Prow battery',mount:'prow',arc:'front',range:30,fp:4}]})
export const colonyHulls={
 terranLancer:picket(1,'Terran escort · Lance',terranGuns(),terranLance()),
 terranGunner:picket(2,'Terran escort · Batteries',terranGuns(),terranGuns()),
 terranTorpedo:picket(3,'Terran escort · Torpedoes',terranGuns(),terranTubes()),
 scoutLancer:mercury(4,'Mercury scout · Lance',terranLance()),
 scoutTorpedo:mercury(5,'Mercury scout · Torpedoes',terranTubes()),
 scoutGunner:mercury(6,'Mercury scout · Battery',terranGuns()),
 callisto:heavy(7,'Callisto',true),ganymede:heavy(8,'Ganymede',false)
}
export const colonySize=h=>h.escort?(h.contactRelay?[.28,.18,.5]:[.32,.22,.58]):[.47,.34,1.04]
const wing=(name,...rows)=>({name,rows:rows.map(([cls,count=1])=>({cls,count}))})
export const colonyGroups=[
 wing('Escorts',['terranLancer',3],['terranGunner',3]),
 wing('Torpedoes',['terranTorpedo',3],['terranLancer',3]),
 wing('Callisto',['callisto'],['terranGunner',2]),
 wing('Ganymede',['ganymede'],['terranTorpedo',2]),
 wing('Scouts',['scoutLancer',3],['scoutTorpedo',3]),
 wing('Screen',['scoutGunner',3],['terranLancer',3])
]
export const colonySlot=.34

// Relentless-class cruiser (the Aegis, BFG Magazines 16 and 18). No source prints a profile. Owner ruling 18 Dec:
// broadsides FP8, prow torpedoes S8, 180 points. Placeholder (not printed): Imperial cruiser hull as the Lunar, battery range 30cm.
export const relentless={title:'Relentless-class Cruiser',cost:180,hp:8,speed:20,pivot:10,shields:2,armorFront:6,armor:5,turrets:2,weapons:[
 {name:'Port batteries',arc:'left',range:30,fp:8},{name:'Starboard batteries',arc:'right',range:30,fp:8},
 {name:'Prow torpedoes',arc:'front',torp:8,speed:30,loaded:true}]}
// BFG Magazine 4 p23, Annual 2002 p60. Magazine 18 uses the encounter price below.
export const hellfire={title:'Hellfire-class Heavy Cruiser',kind:'hc',cost:285,hell1381:true,hp:8,pivot:10,shields:1,speed:20,turn:45,armor:5,armorFront:5,turrets:2,weapons:[
 ...['left','right'].flatMap((arc,i)=>{const mount=i?'starboard':'port';return [{name:mount+' battery',mount,arc,range:45,fp:8},{name:mount+' lances',mount,arc,range:45,lance:2}]}),
 {name:'Prow battery',mount:'prow',arcs:['front','left','right'],range:30,fp:6},
 {name:'Dorsal lance',mount:'dorsal',arcs:['front','left','right'],range:60,lance:1}]}
export const centrisRoster=[{navy:true,cls:'relentless',name:'Aegis',ld:8,pts:180},{navy:true,cls:'dauntless',name:'Achilles',ld:8,pts:110},{navy:false,cls:'hellfire',name:'Bloodlust',ld:7,pts:295}]
// Warp Rift 17 pp6,9,10. PDD Revival 21 selects extra turret, included here.
const tradeBattery=(mount,fp)=>({name:mount+' battery',mount,fp,range:30,...mount==='prow'?{arc:'front'}:{arcs:['left','front','right']}})
const refitEscort={escort:true,hp:1,speed:30,pivot:0,turn:90,shields:1,armorFront:5,armor:5,turrets:1,cost:40}
export const goodsShips={
 archisNoca:{title:'Archis Noca Trade Galleon',kind:'cr',cost:140+10,hp:8,speed:20,pivot:10,turn:45,shields:2,armorFront:5,armor:5,turrets:3,weapons:[...['left','right'].flatMap((arc,i)=>{const mount=i?'starboard':'port';return [{name:mount+' battery',mount,arc,range:30,fp:4},{name:mount+' lances',mount,arc,range:30,lance:2}]}),{name:'Prow battery',mount:'prow',range:30,fp:4,arcs:['left','front','right']}]},
 tradePinnace:{...refitEscort,title:'Pinnace',weapons:[tradeBattery('dorsal',2),{name:'Prow torpedoes',mount:'prow',arc:'front',torp:2,speed:30,loaded:true}]},
 tradeBrigantine:{...refitEscort,title:'Brigantine',weapons:[tradeBattery('dorsal',3),tradeBattery('prow',2)]},
 tradeCargo:{...refitEscort,title:'Armed Cargo Vessel',cost:20,speed:25,turn:45,transport:1,weapons:[tradeBattery('dorsal',2)]}
}

// Revival p17, Ambush Specialist. Preserve better special-weapon thresholds.
export function ambushCritical(target,source,turn,normal){
 const s=source?.from??source
 if(!s?.ambushStart||s.commandLost79||turn<s.ambushStart||turn>=s.ambushStart+2||s.team===target.team||normal>6)return normal
 return Math.max(1,Math.min(normal-1,target.faction==='eldar'&&!target.ghost53?3:5))
}

// XR Imperial Navy, shared sector list • secondary commanders.
export const strategicCommand={limit:3,base:30,retry:15,maxLd:9}

// XR Navy, Secondary. Shared by the fleet editor and the compact two-seat roster.
export const strategicList=b=>['gothic','bastion','armageddon'].includes(b.list)&&!b.cadia393&&!b.inq
export const strategicKey=k=>k==='strategist'||k==='strategistRetry'
export const strategicPrice=level=>level?strategicCommand.base+(level===2?strategicCommand.retry:0):0
export const strategicLd=ld=>ld<strategicCommand.maxLd?ld+1:ld
export const strategicRolls=level=>Number(level===2)
// Keep old saved formations and order bytes readable. Convert a copy only.
export function officerRoster(b,compact){
 if(!b.units.some(u=>compact?u.up?.some(strategicKey):u.strategic))return b
 return {...b,units:b.units.map(u=>{
  if(compact){
   const keys=u.up?.filter(strategicKey)||[]
   if(keys.length!==1||u.strategic)return u
   return {...u,up:u.up.filter(k=>!strategicKey(k)),strategic:keys[0]==='strategistRetry'?2:1}
  }
  if(!u.strategic)return u
  const {strategic,...row}=u
  return {...row,up:[...(u.up||[]),strategic===2?'strategistRetry':'strategist']}
 })}
}
