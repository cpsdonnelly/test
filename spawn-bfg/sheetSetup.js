import {packSheets} from './advancedPack.js'
import {withdrawalLimit,warpEntries} from './rules.js'
/* Each sheet's route from fleet selection to first deployment. Only data here:
   the catalogue also goes to Duel. Standard is explicit, not inferred from
   having a historical roster. Overrides apply after the optional custom build. */
const sol={driftingEscorts:true,solSeries:true,settlement:'sol',standard:true,custom:true,choice:'sol',fleet:'sol',opening:'sol',names:['SOLBLADE','TYRANIDS']}
const siege={standard:true,custom:true,choice:'relief',fleet:'siege'}
const slot={standard:true,fleet:'slot',opening:'slot'}
const scan={entry:'alert',standard:true,choice:'scan'}
const tale={standard:true,fleet:'tale',opening:'tale'}
const night={fleet:'night',opening:'night'}
const strike={override:'strike'}
const broken={standard:true,opening:'starblade',fleet:'starblade',phenomena:'random'}
const broadside={custom:true,phenomena:'random',initiative:'rating'}
const cool={heat:'cool'}
const sunward={heat:'short'}
const expedition={override:'expedition'}
const watch={standard:true,raiderGrid:true}
const chapters={
 '10211':{series:'Elaysion',episodes:['70506','30511','50401']},
 '10216':{series:'Belis Corona',episodes:['80111','60502','60202','60503']}
}
export function chapterSeries(code){
 return chapters[code]?.series??Object.values(chapters).find(group=>group.episodes.includes(code))?.series
}
const outerBattle={phenomena:'scatter',outerRoll:true}
export const setupByCode={
 '80511':{skipField:true,comet:true,foePlaces:true,garrison:{moon:1,orbit:['cmdCenter','wplat','wplat','flakPlat','otorp','otorp']}},
 '80526':{phenomena:'scatter',openPassage:true,bastion:{cls:'naravona',x:0,z:-5},foePlaces:true},
 '80521':{phenomena:'scatter',planetPlaced:true,smallWorld:true,entry:'alert',alertGuard:true,palace:{turrets:2,need:4},garrison:{ground:['abase','silo','msilo']},late:{attack:true,edge:'pick',groups:4}},
 '90181':{standard:true,fleet:'printed',printed:'daemonRun',phenomena:'scatter',zone:5,heat:'left',lateField:true,quest:{attack:true,dir:1},
  page:{map:['a 0 0 30 120 Chaos','b 150 0 30 120 Knights'],deploy:'a',first:'a',turns:0,rule680:'Favoured Concubine must cross the right edge · a boarding action against her changes how much each side wins'}},
 '40201':{phenomena:'scatter',planetPlaced:true,outerRoll:'biosphere',orbitZone:{x:0,z:0,planet:1,band:2},treasure:{count:8,away:4},late:{attack:true,edge:'pick',groups:4},
  page:{map:['p 90 60 Planet'],deploy:'d',turns:0,rule680:'Raiders first, from any edge · take transports by raid or boarding · one point for each transport you control at the end'}},
 '40206':{phenomena:'scatter',manifest:'merchant',pincer:{least:.25,most:.5}},
 '60501':{phenomena:'scatter',planetPlaced:true,garrison:{orbit:['wplat','wplat','otorp','otorp','cmdCenter'],launchers:true},hulk:'chulk96',orbitRace:'hulk'},
 '90406':{phenomena:'scatter',zone:4,sparse:true,auguries:true},
 '20201':{...outerBattle,clearFlagship:true},
 '10266':{tiles:true},
 '70126':{outerZone:true,prize:{hull:'lunar',dir:-1}},
 '70103':{hideout:true},
 '60031':{orbitZone:{x:0,z:0,planet:1.05,band:2.5},late:{attack:true,edge:'any',groups:4},defencePts:250,planetFall:true,orbitRace:true},
 '50106':{garrison:{ground:['abase','silo','silo'],orbit:['wplat','wplat']},crewSkills:true,orbitRace:true,
  late:{attack:false,from:-1,rolls:[{need:5,along:3},{need:3,along:6},{along:6}]}},
 '50101':{garrison:{ground:['silo','abase','silo','silo','abase','silo']},crewSkills:true,orbitRace:true,
  late:{attack:true,gap:4.5,rolls:[{need:5},{need:4},{}]}},
 '10246':{phenomena:'scatter',wings:true},
 '10236':{standard:true,fleet:'printed',printed:'numitor',smallWorld:true,worldDock:{name:'Namub Orbital Dock',x:3,z:-2},arrivals:[
  /* attack, first row, last row + 1, turn, x, z in table tens of cm */
  {attack:true,rows:[2,6],turn:1,x:-.9,z:-6,label:'Cruiser Group One'},
  {attack:true,rows:[6,10],turn:2,x:3.4,z:-6,label:'Cruiser Group Two'},
  {attack:false,rows:[6,11],turn:2,x:-9,z:-6,label:'Cruiser Group Baruch'},
  {attack:true,rows:[0,2],turn:3,x:9,z:-.8,label:'Warmaster Bale'},
  {attack:false,rows:[0,6],turn:4,x:9,z:6,label:'Battle Group Sankara'}]},
 '40126':{standard:true,fleet:'printed',printed:'executionHour',executionHour:true,noWithdrawal:false,names:['CHAOS','IMPERIAL'],arrivals:[
  {attack:true,rows:[0,1],turn:1,x:9,z:0,label:'Charybdis',edge:3},
  {attack:true,rows:[1,2],turn:1,x:9,z:-3,label:'Infidels One',edge:3},
  {attack:true,rows:[2,3],turn:1,x:9,z:3,label:'Infidels Two',edge:3},
  {attack:true,rows:[3,4],turn:3,x:9,z:0,label:'Virulent',edge:3},
  {attack:true,rows:[4,6],turn:5,x:9,z:-3.5,label:'Scylla and Kali',edge:3},
  {attack:true,rows:[6,7],turn:5,x:9,z:0,label:'Planet Killer',edge:3},
  {attack:true,rows:[7,10],turn:5,x:9,z:3.5,label:'Abaddon’s battleships',edge:3}],
  page:{map:['b 135 0 45 120 Achilles and Pegasus'],first:'a',turns:0,rule680:'Fifteen transports must leave by the left edge · the Planet Killer comes for Belatis on turn five'}},
 '10526':{wideFlanks:true,formation:true,terrain:'regular'},
 '10261':{battlegroups:true,initiative:'rating',phenomena:'scatter',page:{map:[],rule680:'One battlegroup each in opposite triangular corners · two more roll to arrive, faster ships sooner · eight turns'}},
 '80102':{page:{rule680:'One cruiser · six turns · finish undamaged on the table with at least one asteroid destroyed'}},
 '80106':{page:{rule680:'Attacker moves first and may re-roll tests in the asteroid belt · defenders who cross the far short edge score half their value'}},
 '50036':{phenomena:'scatter',outerRoll:true,clearCentre:3,orbitZone:{x:0,z:0,planet:.5,band:2.5},page:{name:'Defensive Ring (Refuelling Station)',map:['a 0 0 180 20 Any','a 0 100 180 20 one','a 0 0 20 120 edge','a 160 0 20 120','c 90 60 30 Defence','p 90 60 Station'],deploy:'d',first:'a',turns:8,
  rule680:'Refuelling station destroyed 300 VP, crippled 150, otherwise defender +150 · escorts and one cruiser per 750 points guard it · attackers enter from any one edge, six craft per 750 points in flight'}},
 '90153':{targets:true,phenomena:'scatter',outerRoll:true,names:['ASSASSINS','TARGETS'],page:{map:['b 0 0 180 15 Targets','a 0 105 180 15 Assassins'],deploy:'d',first:'a',turns:0,
  rule680:'The defender names targets worth up to a third of the fleet · destroy them all or make them disengage · otherwise the assassins lose'}},
 '50002':{splitFort:true,phenomena:'scatter',outerRoll:true,clearCentre:3,page:{map:['a 0 0 60 30 1','b 0 90 60 30 2','c 90 60 12 Ramilies'],deploy:'d',first:null,turns:6,
  rule680:'The star fort is shared: the two highest of four dice go to whoever set up first · destroying an enemy quadrant scores 200, crippling one 100 · both fleets start in the corners at one short end'}},
 '80121':{portMaw:true,phenomena:'scatter',outerRoll:true,clearCentre:4.2,names:['RAIDERS','PORT MAW'],page:{map:['a 0 0 180 10 Any','a 0 110 180 10 one','a 0 0 10 120 edge','a 170 0 10 120','o 90 60 Port_Maw'],deploy:'a',first:'a',turns:12,
  rule680:'The defender has four times the points, but every ship starts docked: no shields, half strength, always closing · a 6 frees one each turn · normal victory points'}},
 '80201':{siege:true,phenomena:'scatter',outerRoll:'siege',clearCentre:3,names:['BESIEGERS','GARRISON'],page:{map:['a 0 0 180 15 Any','a 0 105 180 15 one','a 0 0 15 120 edge','a 165 0 15 120','c 90 60 23 Garrison'],deploy:'d',first:null,turns:0,
  rule680:'Destroy the Primary Defence to win · the garrison’s other ships arrive in groups on random edges · choose the fort under SECTOR'}},
 '80026':{phenomena:'scatter',outerRoll:true,names:['RENEGADES','NAVY'],page:{map:['a 0 0 180 15 Renegades','b 0 105 180 15 Navy'],first:null,turns:0,
  rule680:'Drive every enemy ship off the table · one second torpedo salvo per Navy ship · a ship that leaves with under half its hits lost pays full VP, any other pays none'}},
 '20101':{lachlon:true,zone:3,heat:'south',page:{map:['a 0 0 90 15 Chaos','b 0 105 90 15 Navy'],deploy:'d',first:'a',turns:10,
  rule680:'Chaos first · Legatus Stygies wins by touching the station and surviving a turn · Chaos wins by destroying her · ten turns, then Victory Points'}},
 '20106':{trapStation:true,phenomena:'scatter',outerRoll:'biosphere',clearCentre:3,page:{map:['a 0 0 10 120 Attacker','h 90 60 180 60'],deploy:'a',rule680:'Attacker first · a station and its defences hold the centre · defenders arrive from the far short edge, 30 cm further along the long edges each turn'}},
 '30002':{phenomena:'scatter',outerRoll:true,quest:{attack:false,dir:-1}},
 '30003':{phenomena:'scatter',zone:5,quest:{attack:true,hulls:['custodian','explorer4']}},
 '30006':{...outerBattle},
 '40202':{...outerBattle,commerce:true},
 ...chapters,
 '40111':{transports:'solar',page:{rule680:'Six Eldar transports · exit right · 75% wins, 66% wins narrowly, 50% loses narrowly'}},
 '40006':{transports:'allied',rollConvoy:true},
 '10103':{stoneStorm:true},
 '90046':{salvageField:true},
 '10102':{recon:true},
 '90101':{warpEdge:true},
 '70011':{cacheHunt:true},
 '10025':{intactOrbit:true,orbitWatch:true},
 '10029':{zoneTasks:true,orbitWatch:true},
 '10256':{spacePower:true,entry:'flank'},
 '10131':{phenomena:'scatter',squares:[null,'cloud','cloud','rocks','rocks','planetSM']},
 '10001':{wideFlanks:true,formation:true,terrain:'regular'},
 '10002':{plans:true,terrain:'regular'},
 '10053':{freeDivision:true,...broadside,strip:'sectors'},
 '10069':{standard:true,fleet:'glory',opening:'glory'},
 '10073':{entry:'alert',standard:true,custom:true,zone:4,phenomena:'random',armada:true,standbyPenalty:1},
 '10077':{bridge:true,revivalPair:true,drive:warpEntries.reserve,holdAttack:true,settlement:'colony',standard:true,fleet:'darkness',opening:'darkness'},
 '10085':{standard:true,fleet:'cold',opening:'cold',lateZone:5,phenomena:'random'},
 '10093':{...broadside,strip:'titan'},
 '10101':{standard:true,fleet:'nightmare',opening:'nightmare',zone:1,...sunward,brood:'nightmare'},
 '10111':{defenderPenalty:1,standard:true,fleet:'spirit',opening:'spirit',zone:2,heat:'outer',rocks:true},
 '10136':{standard:true,fleet:'frontier',opening:'frontier',heat:'field'},
 '10146':{gravityWell:true},
 ...packSheets,
 '10021':{guardFlag:true},
 '10171':{anomaly:true,standard:true},
 '10241':{muster:'thebes',zone:5,opening:'thebes'},
 '10276':{huntWing:true,standard:true,fleet:'hunt',opening:'hunt',zone:2,...sunward},
 /* The page uses Scenario Seven, Planetary Assault, for its set-up. */
 '10416':{standard:true,deadline:true,orbitZone:{x:6,z:0,planet:.9,band:1.5},page:{map:['a 0 0 15 120 Attackers'],deploy:'d',first:'choice',turns:0,
  rule680:'Defender deploys first, in the planet’s gravity well · attacker within 15 cm of the far short edge · Macro Cannon fires every turn, second or third turn as generators fall'}},
 '80031':{standard:true,phenomena:'none',ringedGiant:{x:-5,z:0,band:.5,moons:[[-1.1,.6],[.2,1.2],[1.3,.6]]},late:{attack:false,edge:3,groups:6},
  page:{map:['a 0 0 90 120 Navy','v 180 0 120 Hive'],rule680:'Tyranids first, from the right edge · the Navy wins with one ship on the table after turn eight'}},
 '10501':{standard:true,fleet:'horizon',names:['TAU','NOVAMARINES'],formation:true,terrain:'horizon',zone:4},
 '10506':{...broken,lateZone:5},
 '10511':{standard:true,fleet:'veil',opening:'veil',...cool,phenomena:'optional'},
 '10516':{drive:warpEntries.deployed,standard:true,fleet:'allies',opening:'allies',zone:2},
 '20006':expedition,
 '20111':{entry:'trap',standard:true,fleet:'rising',opening:'rising',brood:'rising'},
 '30011':{custom:true,initiative:'breakthrough',phenomena:'place'},
 '30016':{page:{rule680:'Convoy first · cross the right edge for each transport’s points · each transport tests Leadership alone at −1 · D10 table from turn three'},evacuation:true,choice:'evacuation',zone:2,phenomena:'scatter',airRaid:true},
 '30026':{doubleHooks:true,prizeExit:true,standard:true,custom:true,fleet:'unknown',opening:'unknown'},
 '30031':{standard:true,fleet:'crossfire',opening:'crossfire',bridge:true},
 '30102':{standard:true,fleet:'hunt',opening:'hunt'},
 '30103':{preferEscape:true,standard:true,fleet:'crescent',opening:'crescent',...cool},
 '30104':{holdAttack:true,standard:true,fleet:'chase',opening:'chase',heat:'oblique'},
 '30106':{...tale,garit:true},
 '30201':{...sol,solBattle:'burn'},
 '30202':{standard:true,custom:true,names:['CHAOS','NAVY'],fleet:'cadia',opening:'cadia'},
 '30502':{noWithdrawal:true,standard:true,fleet:'drones',opening:'drones',attacker:0,heat:'any',
   teamNames:['PROTECTORS','DOCK DRONES'],brief:'Tau Protectors · dock drones'},
 '30511':{evacuation:true,standard:true,fleet:'guidus',opening:'guidus',manifest:'guidus',zone:2,phenomena:'scatter'},
 '40002':{muster:'gauntlet',...watch,manifest:'gauntlet'},
 '40003':{muster:'raiders',...watch,swaps:true,brief:'Ork raiders · 455 stock, swaps after muster. Imperial Navy · 340 plus 12 cargo ships.'},
 '40005':slot,
 '40007':{muster:'sealed',manifest:'sealed'},
 '40008':{muster:'delayed',zone:2,heat:'convoy',delayedContacts:true},
 '40011':{exitCount:6,standard:true,fleet:'hostages',opening:'hostages',zone:4,phenomena:'scatter',bridge:true},
 '40101':{standard:true,fleet:'falling',opening:'falling',skipField:true,noWithdrawal:true,names:['TAU · NUA’TA','DARK ELDAR']},
 '40016':{board:'goods',standard:true,fleet:'goods',opening:'goods',zone:2,manifest:'armed',bridge:true},
 '40102':{exitCount:2,muster:'light',standard:true,fleet:'light',opening:'light',zone:4,brief:'Necron raiders · 240 vs Tau · 280 plus transports'},
 '40131':{...tale,zone:4},
 '50021':{custom:true,prologue:'pirate'},
 '50102':{...strike,bridge:true,choice:'strikeSize',navyCommand:{hull:'mars',title:'Fleet Admiral Starking',ld:8,rerolls:2,priced:true},denyWrecks:'tau',edgeBelt:true,patrol:{x:80,z:60,width:30}},
 '50202':{entry:'return',biosphere:true},
 '50401':{fleet:'centris',roster:'centris',names:['IMPERIAL','CHAOS']},
 '50501':{custom:true,prologue:'corsairs'},
 '50506':{settlement:'rescue',standard:true,fleet:'path',opening:'path',...cool},
 '60002':{...sol,solBattle:'folly'},
 '60003':{solBattle:'node',...sol,feedNode:true,...sunward},
 '60004':{fixedMuster:true,override:'barrage',bridge:true,orbitZone:{x:-6,z:-3,planet:.75,band:1}},
 '60016':{standard:true,fleet:'race'},
 '60202':{...siege,belt:'laurentix'},
 '60203':{solBattle:'stand',...sol,entry:'wave'},
 '60211':{custom:true,landingCraft:true},
 '60216':{page:{},standard:true,fleet:'annual',prologue:'annual'},
 '60502':{...siege,belt:'bairsten'},
 '60503':{...siege,belt:'corona'},
 '70001':{...strike,bridge:true,strikeCaptain:{hull:'murder',title:'Master DuPouzin',ld:8,rerolls:2}},
 '70101':{board:'supplies',defenderPenalty:2,standard:true,fleet:'supply',opening:'supply',zone:4,heat:'outer',names:['HUNTERS','CONVOY']},
 '70111':{strikeCaptain:{hull:'smstrike',title:'Captain Veliaz',name:'Daedalus',ld:9,rerolls:1},heat:'noneNebula',nebula:{sectors:3,slow:10},fixedMuster:true,huntMap:{half:6,tau:[-2,2],marine:[2,4],escape:[5,-5]},drive:warpEntries.mapped,silentStrike:true,noWithdrawal:true,...strike,bridge:true},
 '70141':{standard:true,choice:'prototype',fleet:'prototype',opening:'prototype',skipField:true},
 '70211':{entry:'lanes',standard:true,fleet:'clash',opening:'clash',phenomena:'scatter'},
 '70501':{...scan,custom:true},
 '50041':{loot:true,zone:4,phenomena:'scatter',clearCentre:2},
 '50406':{hours:2.5,phenomena:'scatter'},
 '60026':{hours:2.5,phenomena:'scatter',planetPlaced:true,orbitRace:true},
 '90402':{hours:2.5,phenomena:'scatter',clearCentre:.3},
 '70506':{...scan,printed:'antioc'},
 '70511':{chapterPilot:true,preferEscape:true,standard:true,fleet:'comet',terrain:'comet'},
 '50111':{standard:true,fleet:'printed',printed:'wayStation',wayStation:true,eitherWorld:true,names:['ORK RAIDERS','IMPERIUM'],page:{map:['p 120 60 World','o 153 60 Port','a 0 0 30 120 Orks','b 150 30 30 60 Imperial'],first:'d',turns:10,rule680:'Destroy the way station behind the planet · an Imperial ship jumps after two All Ahead Full moves in a row toward the right edge'}},
 '70121':{wolfHunt:true,phenomena:'scatter',page:{first:'d',deploy:'a',map:['a 0 0 180 45 A','a 0 75 180 45 B','b 165 45 15 30 Convoy'],rule680:'Navy first · a hidden traitor signals on turn three · capture it by boarding · eight turns'}},
 '80002':{holdUntil:withdrawalLimit,custom:true,choice:'colony',override:'diasporex'},
 '80111':{standard:true,custom:true,fleet:'crown',roster:'crown',heat:'belt',phenomena:'scatter'},
 '80506':{holdAutoDefence:true,standard:true,custom:true,fleet:'intercept',opening:'intercept',zone:5,phenomena:'scatter',names:['NAVY','CHAOS']},
 '90004':{standard:true,fleet:'diversion',opening:'diversion',names:['CROWE','DIASPOREX']},
 '90026':{...sol,solSeries:false,fleet:'hive',opening:'hive'},
 '90061':{...slot,prizeCrew:true},
 '90102':{...night,mission:'mines'},
 '90103':{board:'prizes',standard:true,fleet:'pursuit',opening:'pursuit'},
 '90104':{visions:true,preferEscape:true,...broken,...cool},
 '90121':{standard:true,fleet:'final',opening:'final',heat:'none'},
 '90125':{holdDaemon:true,preferEscape:true,standard:true,fleet:'tears',opening:'tears',heat:'oblique'},
 '90145':{...sol,fleet:'stones',opening:'stones'},
 '90185':{standard:true,fleet:'grace',opening:'grace',...cool},
 '90201':{...expedition,second:true},
 '90501':{...night,mission:'rescue'},
 '90502':{drive:warpEntries.edge,settlement:'mantis',standard:true,fleet:'mantis',opening:'mantis'}
}

/* Absent optional flags are not numbers. Read modifiers through this boundary. */
export const standbyPenalty=(plan,turn)=>turn===1?(plan.standbyPenalty??0):0

/* The early penalty lasts through the third turn, unlike the one-turn standby modifier. */
export function earlyPenalty(plan,turn,defending){
 return defending&&turn<=3?(plan.defenderPenalty??0):0
}
