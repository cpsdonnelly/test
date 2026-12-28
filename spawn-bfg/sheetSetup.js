import {packSheets} from './advancedPack.js'
import {withdrawalLimit,warpEntries} from './rules.js'
/* Each sheet's route from fleet selection to first deployment. Only data here:
   the catalogue also goes to Duel. Standard is explicit, not inferred from
   having a historical roster. Overrides apply after the optional custom build.
   Lists of steps, each a function in the table named here in game.js: turnStart as a turn
   starts (TURN_STEPS), world for terrain the page prints (WORLD_STEPS), setOut for what is
   laid out before deployment (SET_OUT_STEPS). manifest names one cargo choice (MANIFESTS),
   zones one deployment area (DEPLOY_ZONES), dress the fleet's named fittings (DRESS_STEPS).
   firstPlacement uses the deployment dice, placementOverride can supersede the result.
   placementStep runs before picking the unit, placementHint at the human prompt.
   nextPlacement names who places next, never the first placement. initiative names
   a mission roll for turn one. extraVP and finalReport
   are independent: e.g. wrecks award points but use ordinary sheet verdicts.
   planetPlaced means the mission brings its own planet, so none is rolled. */
const solFleet={driftingEscorts:true,settlement:'sol',standard:true,custom:true,choice:'sol',fleet:'sol',opening:'sol',names:['SOLBLADE','TYRANIDS']}
const siege={standard:true,custom:true,choice:'relief',fleet:'siege'}
const sol={...solFleet,solSeries:true,finalReport:'sol'}
const slot={finalReport:'slot',extraVP:'raiders',standard:true,fleet:'slot',opening:'slot'}
const scan={finalReport:'scan',entry:'alert',standard:true,choice:'scan'}
const tale={standard:true,fleet:'tale',opening:'tale'}
const night={dress:['night'],fleet:'night',opening:'night'}
const strike={beforePlacement:'strike',override:'strike'}
const broken={standard:true,opening:'starblade',fleet:'starblade',phenomena:'random'}
const broadside={nextPlacement:'firstFleet',custom:true,phenomena:'random',initiative:'rating'}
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
 '90066':{setOut:['blackShip'],zones:'blackShip',dress:['fighterDecks'],afterPlacement:'layChoir',phenomena:'scatter'},
 '30036':{afterPlacement:'hideLart',turnStart:['podFlight'],standard:true,fleet:'printed',printed:'hammer',phenomena:'scatter',names:['CROWE','LART']},
 '90106':{setOut:['kravertus'],turnStart:['hideInOrbit'],standard:true,fleet:'printed',printed:'kravertus',zone:4,phenomena:'scatter',planetPlaced:true,world:['kravertusWorld'],quest:{attack:true,dir:1},names:['CHAOS','IMPERIAL'],
  late:{attack:false,edge:'long',groups:2,turn:3,near:4,rolls:[{need:4}]}},
 '70116':{setOut:['giftContacts'],world:['giftBelts'],extraVP:'gift'},
 '70206':{setOut:['stackedDivisions']},
 '10231':{setOut:['chaosDivisions']},
 '10202':{setOut:['divisions']},
 '60106':{setOut:['landingArrivals']},
 '50116':{setOut:['ringArrivals']},
 '10061':{turnStart:['gravity']},
 '80511':{setOut:['cometField','misplaceUnit'],turnStart:['comet'],skipField:true,garrison:{moon:1,orbit:['cmdCenter','wplat','wplat','flakPlat','otorp','otorp']}},
 '80526':{setOut:['raiseBastion','misplaceUnit'],phenomena:'scatter',openPassage:true,bastion:{cls:'naravona',x:0,z:-5},},
 '80521':{zones:'orbitGuard',setOut:['postGuard'],phenomena:'scatter',planetPlaced:true,smallWorld:true,entry:'alert',alertGuard:true,palace:{turrets:2,need:4},garrison:{ground:['abase','silo','msilo']},late:{attack:true,edge:'pick',groups:4}},
 '90181':{nextPlacement:'attackers',standard:true,fleet:'printed',printed:'daemonRun',phenomena:'scatter',zone:5,heat:'left',lateField:true,quest:{attack:true,dir:1},
  page:{map:['a 0 0 30 120 Chaos','b 150 0 30 120 Knights'],deploy:'a',first:'a',turns:0,rule680:'Favoured Concubine must cross the right edge · a boarding action against her changes how much each side wins'}},
 '40201':{setOut:['layTreasure'],turnStart:['adrift'],phenomena:'scatter',planetPlaced:true,outerRoll:'biosphere',orbitZone:{x:0,z:0,planet:1,band:2},treasure:{count:8,away:4,late:{attack:true,edge:'pick',groups:4}},
  page:{map:['p 90 60 Planet'],deploy:'d',turns:0,rule680:'Raiders first, from any edge · take transports by raid or boarding · one point for each transport you control at the end'}},
 '40206':{zones:'pincer',setOut:['splitPincer'],nextPlacement:'pincer',phenomena:'scatter',manifest:'merchant',pincer:{least:.25,most:.5}},
 '60501':{setOut:['doomHulk'],phenomena:'scatter',planetPlaced:true,garrison:{orbit:['wplat','wplat','otorp','otorp','cmdCenter'],launchers:true},hulk:'chulk96',orbitRace:'hulk'},
 '80101':{placementStep:'line',zones:'line',extraVP:'lineLosses',fleetSeats:'inquisition',turnStart:['bloodBond'],holdLine:true,phenomena:'scatter',zone:5,skipField:true,page:{map:['b 90 0 60 120 Defence'],turns:0,rule680:'Attackers arrive by dice every turn · the defender needs 2,000 points more than the worth of the ships it loses or withdraws'}},
 '90129':{afterPlacement:'removeBeacons',extraVP:'tide',warpSpace:true,phenomena:'scatter',zone:5,skipField:true,page:{map:['a 15 0 150 15 Fleet A','b 15 105 150 15 Fleet B'],first:null,turns:8,rule680:'Shots past 30 cm need a 4+ to get through · no attack craft or teleport attacks · most victory points after eight turns wins'}},
 '80126':{world:['layNebula'],fleetSeats:'venturer',nebulaRun:true,phenomena:'scatter',zone:5,skipField:true,page:{map:['b 0 0 60 60 1–2','b 60 0 60 60 3–4','b 120 0 60 60 5–6','a 0 105 180 15 Runners'],deploy:'d',first:null,turns:6,rule680:'Take the Venturer off the far long edge before anyone boards or raids her · six turns'}},
 '60101':{placementStep:'alurmen',zones:'alurmenCorners',setOut:['manAlurmen'],world:['layAlurmen'],fleetSeats:'alurmen',alurmen:true,phenomena:'scatter',planetPlaced:true,zone:1,skipField:true,names:['CHAOS','RIVALS'],page:{map:['a 0 0 46 46 Corner','b 134 0 46 46 Corner','p 90 20 Planet','o 90 90 Alurmen'],first:null,turns:0,rule680:'Silence the Eldar stations in low orbit, then land troops · eight assault points ahead at the end of an End Phase wins'}},
 '80211':{placementOverride:'defender',zones:'traders',setOut:['layResvar'],nextPlacement:'traders',turnStart:['resvar'],turnEnd:['witnesses'],phenomena:'scatter',innerFlip:true,resvar:true,page:{map:['a 0 0 15 120 Attacker','b 165 0 15 120 Tau'],first:'a',turns:0,rule680:'Attacker first · the Demiurg run for the Tau edge · ends when they are gone'}},
 '90406':{phenomena:'scatter',keepFor:'hydrass',zone:4,sparse:true,auguries:true},
 '20201':{...outerBattle,clearFlagship:true},
 '10266':{setOut:['holdTiles'],},
 '70126':{setOut:['prizeField'],outerZone:true,prize:{hull:'lunar',dir:-1}},
 '70103':{setOut:['hideRaider'],hideout:true},
 '60031':{turnStart:['planetFall'],orbitZone:{x:0,z:0,planet:1.05,band:2.5},late:{attack:true,edge:'any',groups:4},defencePts:250,planetFall:true,orbitRace:true},
 '50106':{setOut:['crewSkills'],garrison:{ground:['abase','silo','silo'],orbit:['wplat','wplat']},orbitRace:true,
  late:{attack:false,from:-1,rolls:[{need:5,along:3},{need:3,along:6},{along:6}]}},
 '50101':{setOut:['crewSkills'],garrison:{ground:['silo','abase','silo','silo','abase','silo']},orbitRace:true,
  late:{attack:true,gap:4.5,rolls:[{need:5},{need:4},{}]}},
 '10246':{setOut:['holdWings'],phenomena:'scatter',},
 '10236':{standard:true,fleet:'printed',printed:'numitor',smallWorld:true,worldDock:{name:'Namub Orbital Dock',x:3,z:-2},arrivals:[
  /* attack, first row, last row + 1, turn, x, z in table tens of cm */
  {attack:true,rows:[2,6],turn:1,x:-.9,z:-6,label:'Cruiser Group One'},
  {attack:true,rows:[6,10],turn:2,x:3.4,z:-6,label:'Cruiser Group Two'},
  {attack:false,rows:[6,11],turn:2,x:-9,z:-6,label:'Cruiser Group Baruch'},
  {attack:true,rows:[0,2],turn:3,x:9,z:-.8,label:'Warmaster Bale'},
  {attack:false,rows:[0,6],turn:4,x:9,z:6,label:'Battle Group Sankara'}]},
 '60201':{initiative:'shadowsun',setOut:['layArcianr','tauRelief'],world:['worldArcianr'],turnStart:['overrun'],standard:true,fleet:'printed',printed:'arcianr',arcianr:true,zone:3,phenomena:'random',planetPlaced:true,names:['TAU','TYRANIDS'],
  page:{table:[180,120],map:['p 20 60 Ar’Cianr','a 150 0 30 120 Tau fleet and convoy'],turns:0,first:null,rule680:'Two of three: lose no Tau capital ship · land 10 assault points · let no Tyranid capital of Forces 1 and 2 escape'}},
 '40126':{setOut:['layExecution'],turnStart:['belatis'],standard:true,fleet:'printed',printed:'executionHour',executionHour:true,noWithdrawal:false,names:['CHAOS','IMPERIAL'],arrivals:[
  {attack:true,rows:[0,1],turn:1,x:9,z:0,label:'Charybdis',edge:3},
  {attack:true,rows:[1,2],turn:1,x:9,z:-3,label:'Infidels One',edge:3},
  {attack:true,rows:[2,3],turn:1,x:9,z:3,label:'Infidels Two',edge:3},
  {attack:true,rows:[3,4],turn:3,x:9,z:0,label:'Virulent',edge:3},
  {attack:true,rows:[4,6],turn:5,x:9,z:-3.5,label:'Scylla and Kali',edge:3},
  {attack:true,rows:[6,7],turn:5,x:9,z:0,label:'Planet Killer',edge:3},
  {attack:true,rows:[7,10],turn:5,x:9,z:3.5,label:'Abaddon’s battleships',edge:3}],
  page:{map:['b 135 0 45 120 Achilles and Pegasus'],first:'a',turns:0,rule680:'Fifteen transports must leave by the left edge · the Planet Killer comes for Belatis on turn five'}},
 '10526':{wideFlanks:true,formation:true,terrain:'regular'},
 '10261':{setOut:['holdBattlegroups'],nextPlacement:'firstFleet',battlegroups:true,initiative:'rating',phenomena:'scatter',page:{map:[],rule680:'One battlegroup each in opposite triangular corners · two more roll to arrive, faster ships sooner · eight turns'}},
 '80102':{page:{rule680:'One cruiser · six turns · finish undamaged on the table with at least one asteroid destroyed'}},
 '80106':{firstPlacement:'chart',page:{rule680:'Attacker moves first and may re-roll tests in the asteroid belt · defenders who cross the far short edge score half their value'}},
 '50036':{phenomena:'scatter',outerRoll:true,clearCentre:3,orbitZone:{x:0,z:0,planet:.5,band:2.5},page:{name:'Defensive Ring (Refuelling Station)',map:['a 0 0 180 20 Any','a 0 100 180 20 one','a 0 0 20 120 edge','a 160 0 20 120','c 90 60 30 Defence','p 90 60 Station'],deploy:'d',first:'a',turns:8,
  rule680:'Refuelling station destroyed 300 VP, crippled 150, otherwise defender +150 · escorts and one cruiser per 750 points guard it · attackers enter from any one edge, six craft per 750 points in flight'}},
 '90153':{setOut:['nameTargets'],afterPlacement:'steadyNerves',nextPlacement:'targets',turnStart:['reloaded'],phenomena:'scatter',outerRoll:true,names:['ASSASSINS','TARGETS'],page:{map:['b 0 0 180 15 Targets','a 0 105 180 15 Assassins'],deploy:'d',first:'a',turns:0,
  rule680:'The defender names targets worth up to a third of the fleet · destroy them all or make them disengage · otherwise the assassins lose'}},
 '50002':{setOut:['laySplitFort'],afterPlacement:'splitFort',splitFort:true,phenomena:'scatter',outerRoll:true,clearCentre:3,page:{map:['a 0 0 60 30 1','b 0 90 60 30 2','c 90 60 12 Ramilies'],deploy:'d',first:null,turns:6,
  rule680:'The star fort is shared: the two highest of four dice go to whoever set up first · destroying an enemy quadrant scores 200, crippling one 100 · both fleets start in the corners at one short end'}},
 '80121':{setOut:['layPort'],turnStart:['castOffs'],portMaw:true,phenomena:'scatter',outerRoll:true,clearCentre:4.2,names:['RAIDERS','PORT MAW'],page:{map:['a 0 0 180 10 Any','a 0 110 180 10 one','a 0 0 10 120 edge','a 170 0 10 120','o 90 60 Port_Maw'],deploy:'a',first:'a',turns:12,
  rule680:'The defender has four times the points, but every ship starts docked: no shields, half strength, always closing · a 6 frees one each turn · normal victory points'}},
 '40116':{zones:'norduun',standard:true,fleet:'printed',printed:'norduun',norduun:true,skipField:true,heat:'none',zone:5,phenomena:'scatter',names:['IMPERIAL','CHAOS'],page:{table:[180,120],map:['a 120 75 60 45 Imperial','b 0 75 30 45 Force_A','b 120 0 60 15 Force_B','b 30 0 30 15 Convoy'],turns:0,first:null,rule680:'The Imperials need 230 points and their Grand Cruiser alive · the convoy runs for the right edge'}},
 '70102':{zones:'leftBase',world:['layClusters'],setOut:['hideClusters'],turnStart:['clusters'],standard:true,skipField:true,phenomena:'none',planetPlaced:true,names:['PATROL','ORKS'],page:{table:[180,120],map:['a 0 0 15 120 Patrol','p 40 51 Large_planet','p 80 53 Small_planet','r 124 4 33 17 1–2','r 124 34 32 40 3–4','r 125 86 30 24 5–6','r 87 96 26 16'],deploy:'a',turns:0,first:null,rule680:'Destroy the Ork Hulk · the Orks lie hidden in the rear asteroids until you reach the small planet'}},
 '30101':{zones:'leftEdge',world:['layPatrol'],setOut:['hidePatrol'],turnStart:['ambushers'],standard:true,skipField:true,phenomena:'none',planetPlaced:true,names:['PATROL','PIRATES'],page:{table:[180,120],map:['a 0 0 8 120 Patrol','p 25 25 Gas_planet','r 30 105 25 15 1','r 80 105 25 15 2','r 130 105 25 15 3'],deploy:'a',turns:0,first:'a',rule680:'Destroy the pirates hidden in the asteroid fields · only destroyed and crippled ships score'}},
 '90177':{zones:'mobeel',setOut:['layMobeel'],turnStart:['twentySided'],standard:true,fleet:'printed',printed:'mobeel',skipField:true,phenomena:'none',names:['IMPERIAL','CHAOS'],page:{table:[180,120],map:['a 0 105 180 15 Imperial','c 155 16 17 Chaos','c 56 54 3 Fort_Gaines','c 121 61 3 Fort_Morgan','c 89 31 2 Platform'],turns:0,first:null,rule680:'Force the gap between the two forts · Chaos must destroy all four Imperial cruisers · reinforcements on a D20 from turn 3'}},
 '70136':{setOut:['layFields'],turnEnd:['searchFields'],keepFor:'haven',nextSheet:'50103',standard:true,skipField:true,phenomena:'none',names:['SEARCHERS','ELDAR'],page:{table:[180,120],map:['a 0 0 15 120 Searchers','b 165 0 15 120 Eldar','v 60 0 120 -','v 120 0 120 -','l 0 60 180 -'],turns:10,first:null,rule680:'Search all six asteroid fields to find the Haven · end your turn with a ship or craft in a field and no Eldar ship or craft there'}},
 '50103':{zones:'haven',setOut:['layHaven'],afterInitiative:'standingPatrols',follows:'70136',anyFacing:true,standard:true,skipField:true,phenomena:'none',names:['SEARCHERS','ELDAR'],page:{table:[180,120],map:['c 90 60 45 -','c 90 60 30 -','p 90 60 Haven'],turns:10,first:null,rule680:'Cross the asteroid ring and destroy the Haven Spire, or make it disengage'}},
 '90165':{zones:'webGate',setOut:['layGate'],extraVP:'gate',turnStart:['webwayGate'],shatteredGate:true,skipField:true,standard:true,phenomena:'none',page:{table:[180,120],map:['a 0 0 180 30 A','b 0 90 180 30 B','c 90 60 15 Gate'],turns:6,rule680:'Six turns · destroy the Webway Gate for 200 VP or hold it for 300 · Eldar protect it and may bring one unit through on turn three'}},
 '90403':{zones:'abhorrence',afterDraft:'tugs',extraVP:'towedWreck',turnStart:['abhorrence'],abhor:true,standard:true,fleet:'printed',printed:'abhorrence',custom:true,phenomena:'none',names:['ELDAR','IMPERIAL'],
  page:{table:[180,120],first:'a',map:['a 135 45 45 75 Eldar','b 0 45 120 75 Imperial','l 0 0 180 Planet'],turns:0,rule680:'Tow the Abhorrence off your own short edge for 500 VP · the battle ends when she is towed away or falls into the planet'}},
 '90011':{zones:'booty',setOut:['pickBand'],nextPlacement:'firstFleet',extraVP:'booty',booty:true,standard:true,phenomena:'scatter',clearCentre:2.2,initiative:'rating',page:{table:[180,120],map:['p 90 60 Hulk','a 0 105 180 15 Any','b 0 0 180 15 Any'],turns:0,rule680:'Board the hulk with a capital ship and leave the table with the booty for 500 VP · whoever destroys the booty loses 400'}},
 '90001':{zones:'hulkRace',extraVP:'technology',hulkLoot:'race',standard:true,phenomena:'scatter',clearCentre:2.2,page:{table:[180,120],map:['p 90 60 Hulk','a 0 100 180 10 Any','b 0 10 180 10 Any'],turns:0,rule680:'Search or tow the drifting hulk · 50 points per piece of tech brought home · D6 × 75 for towing it off the table'}},
 '90006':{zones:'hulkWatch',setOut:['postHulkGuard'],hulkLoot:'watch',standard:true,phenomena:'scatter',clearCentre:3.2,page:{table:[180,120],map:['p 80 60 Hulk','a 0 0 20 120 Raiders','b 147 0 33 15 1','b 147 105 33 15 2','b 160 20 20 80 3'],turns:0,rule680:'Raiders loot or tow the hulk and must leave by a table edge · 1 per crippled, 2 per destroyed · tech 1, tow 4 · hulk still holding tech 2 to the defender'}},
 '40021':{zones:'gasRaid',setOut:['layCounterStrike'],world:['giantWorld'],extraVP:'cargo',counterStrike:true,standard:true,skipField:true,phenomena:'scatter',planetPlaced:true,names:['IMPERIAL','RENEGADES'],page:{table:[180,120],map:['p 90 60 World','a 0 0 8 120 Imperial','b 57 0 5 120 Line','o 90 15 Cargo'],first:'a',deploy:'d',turns:0,rule680:'Capture the four cargo ships with assault boats · 50 points each to whoever owns one at the end · Renegades leave by the far short edge'}},
 '40121':{placementStep:'towEnd',zones:'towAmbush',setOut:['layHulkTow'],nextPlacement:'attackers',turnStart:['wakeHulk'],hulkTow:true,skipField:true,phenomena:'none',page:{table:[180,120],first:'d',deploy:'a',turns:0,map:['a 0 0 180 45 Ambush','a 0 75 180 45 Ambush','b 0 27 20 66 Convoy_1-3','b 160 27 20 66 Convoy_4-6'],rule680:'Get the hulk off the far short edge · more than 15 damage ruins it · its guns wake by dice from turn two'}},
 '30116':{zones:'maw',setOut:['layMaw'],world:['worldMaw'],maw:true,standard:true,skipField:true,heat:'left',zone:3,phenomena:'scatter',planetPlaced:true,names:['CHAOS','DEFENDERS'],page:{table:[225,120],map:['a 210 0 15 120 Attackers'],turns:6,first:'a',rule680:'Chaos lays 15 mines in the marked strip and keeps its minelayers alive · six turns'}},
 '80206':{zones:'fularis',setOut:['layFularis'],fularis:true,phenomena:'scatter',planetPlaced:true,outerRoll:true,names:['CHAOS','DEFENDERS'],page:{map:['p 65 60 Planet','a 165 0 15 120 Blackstones','c 65 60 60 Defence'],deploy:'d',first:null,turns:0,rule680:'Two free Blackstones fire at the planet from 75 cm or closer · the defender wins by crippling one'}},
 '80201':{placementStep:'siegeEdge',zones:'siege',setOut:['laySiege'],siege:true,phenomena:'scatter',outerRoll:'siege',clearCentre:3,names:['BESIEGERS','GARRISON'],page:{map:['a 0 0 180 15 Any','a 0 105 180 15 one','a 0 0 15 120 edge','a 165 0 15 120','c 90 60 23 Garrison'],deploy:'d',first:null,turns:0,
  rule680:'Destroy the Primary Defence to win · the garrison’s other ships arrive in groups on random edges · choose the fort under SECTOR'}},
 '80026':{phenomena:'scatter',outerRoll:true,names:['RENEGADES','NAVY'],page:{map:['a 0 0 180 15 Renegades','b 0 105 180 15 Navy'],first:null,turns:0,
  rule680:'Drive every enemy ship off the table · one second torpedo salvo per Navy ship · a ship that leaves with under half its hits lost pays full VP, any other pays none'}},
 '20101':{setOut:['lachlonFleets'],turnStart:['runnerSaved'],lachlon:true,zone:3,heat:'south',page:{map:['a 0 0 90 15 Chaos','b 0 105 90 15 Navy'],deploy:'d',first:'a',turns:10,
  rule680:'Chaos first · Legatus Stygies wins by touching the station and surviving a turn · Chaos wins by destroying her · ten turns, then Victory Points'}},
 '20106':{setOut:['raiseTrap'],trapStation:true,phenomena:'scatter',outerRoll:'biosphere',clearCentre:3,page:{map:['a 0 0 10 120 Attacker','h 90 60 180 60'],deploy:'a',rule680:'Attacker first · a station and its defences hold the centre · defenders arrive from the far short edge, 30 cm further along the long edges each turn'}},
 '30002':{setOut:['raiderContacts'],phenomena:'scatter',outerRoll:true,quest:{attack:false,dir:-1}},
 '30003':{setOut:['caravanContacts'],phenomena:'scatter',zone:5,quest:{attack:true,hulls:['custodian','explorer4']}},
 '30006':{...outerBattle},
 '40202':{zones:'leaders',beforeRoll:'commerce',...outerBattle,commerce:true},
 ...chapters,
 '40111':{transports:'solar',page:{rule680:'Six Eldar transports · exit right · 75% wins, 66% wins narrowly, 50% loses narrowly'}},
 '40006':{transports:'allied',rollConvoy:true},
 '10103':{stoneStorm:true},
 '90046':{salvageField:true},
 '10102':{firstPlacement:'recon',afterPlacement:'removeLabels',turnStart:['reconArrivals'],recon:true},
 '90101':{turnStart:['warpEddy'],warpEdge:true},
 '70011':{cacheHunt:true},
 '10025':{intactOrbit:true,orbitWatch:true},
 '10029':{zoneTasks:true,orbitWatch:true},
 '10256':{zones:'corners',extraVP:'destruction',spacePower:true,entry:'flank'},
 '10131':{setOut:['minorEngagement'],phenomena:'scatter',squares:[null,'cloud','cloud','rocks','rocks','planetSM']},
 '10001':{wideFlanks:true,formation:true,terrain:'regular'},
 '10002':{placementHint:'orders',zones:'plans',anyFacing:true,plans:true,terrain:'regular'},
 '10053':{firstPlacement:'sectors',zones:'sectors',anyFacing:true,freeDivision:true,...broadside,strip:'sectors'},
 '10069':{standard:true,fleet:'glory',opening:'glory'},
 '10073':{zones:'armada',anyFacing:true,beforePlacement:'armada',planetPlaced:true,entry:'alert',standard:true,custom:true,zone:4,phenomena:'random',armada:true,standbyPenalty:1},
 '10077':{dress:['emissaries'],turnStart:['mantisMove'],bridge:true,revivalPair:true,drive:warpEntries.reserve,holdAttack:true,settlement:'colony',standard:true,fleet:'darkness',opening:'darkness'},
 '10085':{standard:true,fleet:'cold',opening:'cold',lateZone:5,phenomena:'random'},
 '10093':{firstPlacement:'titan',zones:'titan',...broadside,strip:'titan'},
 '10101':{dress:['brood'],planetPlaced:true,standard:true,fleet:'nightmare',opening:'nightmare',zone:1,...sunward,brood:'nightmare'},
 '10111':{turnStart:['leaveOrbit'],defenderPenalty:1,standard:true,fleet:'spirit',opening:'spirit',zone:2,heat:'outer',rocks:true},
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
 '10501':{beforeFormation:'horizon',standard:true,fleet:'horizon',names:['TAU','NOVAMARINES'],formation:true,terrain:'horizon',zone:4},
 '10506':{...broken,lateZone:5},
 '10511':{standard:true,fleet:'veil',opening:'veil',...cool,phenomena:'optional'},
 '10516':{turnStart:['mantisMove','allyLock'],drive:warpEntries.deployed,standard:true,fleet:'allies',opening:'allies',zone:2},
 '20006':{...expedition,standard:true,phenomena:'scatter',zones:'rising',entry:'trap',opening:'lytanBait',noWithdrawal:true},
 '20111':{dress:['brood'],zones:'rising',entry:'trap',standard:true,fleet:'rising',opening:'rising',brood:'rising'},
 '30011':{custom:true,initiative:'breakthrough',phenomena:'place'},
 '30016':{afterInitiative:'airRaid',turnStart:['tender','evacEvent'],page:{rule680:'Convoy first · cross the right edge for each transport’s points · each transport tests Leadership alone at −1 · D10 table from turn three'},evacuation:true,choice:'evacuation',zone:2,phenomena:'scatter',},
 '30026':{doubleHooks:true,prizeExit:true,standard:true,custom:true,fleet:'unknown',opening:'unknown'},
 '30031':{standard:true,fleet:'crossfire',opening:'crossfire',bridge:true},
 '30102':{standard:true,fleet:'hunt',opening:'hunt'},
 '30103':{preferEscape:true,standard:true,fleet:'crescent',opening:'crescent',...cool},
 '30104':{holdAttack:true,standard:true,fleet:'chase',opening:'chase',heat:'oblique'},
 '30106':{turnStart:['chase'],...tale,garit:true},
 '30201':{turnStart:['solarSurge','solDrift','silentStrike'],...sol,solBattle:'burn'},
 '30202':{finalReport:'cadia',turnStart:['cadiaPatrol'],standard:true,custom:true,names:['CHAOS','NAVY'],fleet:'cadia',opening:'cadia'},
 '30502':{turnStart:['drones'],noWithdrawal:true,standard:true,fleet:'drones',opening:'drones',attacker:0,heat:'any',
   teamNames:['PROTECTORS','DOCK DRONES'],brief:'Tau Protectors · dock drones'},
 '30511':{turnStart:['tender','evacEvent'],evacuation:true,standard:true,fleet:'guidus',opening:'guidus',manifest:'guidus',zone:2,phenomena:'scatter'},
 '40002':{afterPlacement:'convoy',muster:'gauntlet',...watch,manifest:'gauntlet'},
 '40003':{muster:'raiders',...watch,swaps:true,brief:'Ork raiders · 455 stock, swaps after muster. Imperial Navy · 340 plus 12 cargo ships.'},
 '40005':{turnStart:['slotFlights'],...slot},
 '40007':{turnStart:['drift'],muster:'sealed',manifest:'sealed'},
 '40008':{afterPlacement:'revealContacts',turnStart:['drift'],muster:'delayed',zone:2,heat:'convoy',delayedContacts:true},
 '40011':{exitCount:6,standard:true,fleet:'hostages',opening:'hostages',zone:4,phenomena:'scatter',bridge:true},
 '40101':{standard:true,fleet:'falling',opening:'falling',skipField:true,noWithdrawal:true,names:['TAU · NUA’TA','DARK ELDAR']},
 '40016':{board:'goods',standard:true,fleet:'goods',opening:'goods',zone:2,manifest:'armed',bridge:true},
 '40102':{exitCount:2,muster:'light',standard:true,fleet:'light',opening:'light',zone:4,brief:'Necron raiders · 240 vs Tau · 280 plus transports'},
 '40131':{...tale,zone:4},
 '50021':{custom:true,prologue:'pirate'},
 '50102':{zones:'patrol',...strike,bridge:true,choice:'strikeSize',navyCommand:{hull:'mars',title:'Fleet Admiral Starking',ld:8,rerolls:2,priced:true},denyWrecks:'tau',edgeBelt:true,patrol:{x:80,z:60,width:30}},
 '50202':{placementHint:'biosphere',beforeRoll:'readiness',entry:'return',biosphere:true},
 '50401':{zones:'centris',finalReport:'centris',fleet:'centris',roster:'centris',names:['IMPERIAL','CHAOS']},
 '50501':{custom:true,prologue:'corsairs'},
 '50506':{settlement:'rescue',standard:true,fleet:'path',opening:'path',...cool},
 '60002':{turnStart:['solDrift','silentStrike'],...sol,solBattle:'folly'},
 '60003':{turnStart:['solDrift','silentStrike'],solBattle:'node',...sol,feedNode:true,...sunward},
 '60004':{beforePlacement:'barrage',fixedMuster:true,override:'barrage',bridge:true,orbitZone:{x:-6,z:-3,planet:.75,band:1}},
 '60016':{standard:true,fleet:'race'},
 '60202':{...siege,belt:'laurentix'},
 '60203':{turnStart:['solDrift','silentStrike'],solBattle:'stand',...sol,entry:'wave'},
 '60211':{turnStart:['landings'],custom:true,landingCraft:true},
 '60216':{page:{},standard:true,fleet:'annual',prologue:'annual'},
 '60502':{...siege,belt:'bairsten'},
 '60503':{...siege,belt:'corona'},
 '70001':{...strike,bridge:true,strikeCaptain:{hull:'murder',title:'Master DuPouzin',ld:8,rerolls:2}},
 '70101':{board:'supplies',defenderPenalty:2,standard:true,fleet:'supply',opening:'supply',zone:4,heat:'outer',names:['HUNTERS','CONVOY']},
 '70111':{turnStart:['mantisMove'],strikeCaptain:{hull:'smstrike',title:'Captain Veliaz',name:'Daedalus',ld:9,rerolls:1},heat:'noneNebula',nebula:{sectors:3,slow:10},fixedMuster:true,huntMap:{half:6,tau:[-2,2],marine:[2,4],escape:[5,-5]},drive:warpEntries.mapped,silentStrike:true,noWithdrawal:true,...strike,bridge:true},
 '70141':{finalReport:'prototype',turnStart:['minesweep'],standard:true,choice:'prototype',fleet:'prototype',opening:'prototype',skipField:true},
 '70211':{finalReport:'carriers',turnStart:['carrierLane'],entry:'lanes',standard:true,fleet:'clash',opening:'clash',phenomena:'scatter'},
 '70501':{...scan,custom:true},
 '50041':{loot:true,zone:4,phenomena:'scatter',clearCentre:2},
 '50406':{hours:2.5,phenomena:'scatter'},
 '60026':{hours:2.5,phenomena:'scatter',planetPlaced:true,orbitRace:true},
 '90402':{hours:2.5,phenomena:'scatter',clearCentre:.3},
 '70506':{...scan,printed:'antioc'},
 '70511':{dress:['emissaries'],chapterPilot:true,preferEscape:true,standard:true,fleet:'comet',terrain:'comet'},
 '50111':{zones:'wayStation',setOut:['raiseWayStation'],standard:true,fleet:'printed',printed:'wayStation',wayStation:true,eitherWorld:true,names:['ORK RAIDERS','IMPERIUM'],page:{map:['p 120 60 World','o 153 60 Port','a 0 0 30 120 Orks','b 150 30 30 60 Imperial'],first:'d',turns:10,rule680:'Destroy the way station behind the planet · an Imperial ship jumps after two All Ahead Full moves in a row toward the right edge'}},
 '70121':{zones:'wolves',setOut:['layWolfHunt'],nextPlacement:'attackers',turnStart:['traitorSignal'],wolfHunt:true,phenomena:'scatter',page:{first:'d',deploy:'a',map:['a 0 0 180 45 A','a 0 75 180 45 B','b 165 45 15 30 Convoy'],rule680:'Navy first · a hidden traitor signals on turn three · capture it by boarding · eight turns'}},
 '80002':{holdUntil:withdrawalLimit,custom:true,choice:'colony',override:'diasporex'},
 '80111':{finalReport:'crown',turnStart:['beltDrift'],standard:true,custom:true,fleet:'crown',roster:'crown',heat:'belt',phenomena:'scatter'},
 '80506':{finalReport:'intercept',turnStart:['flagSignal'],holdAutoDefence:true,standard:true,custom:true,fleet:'intercept',opening:'intercept',zone:5,phenomena:'scatter',names:['NAVY','CHAOS']},
 '90004':{turnStart:['debris'],standard:true,fleet:'diversion',opening:'diversion',names:['CROWE','DIASPOREX']},
 '90026':{turnStart:['solDrift','silentStrike'],...solFleet,solSeries:false,fleet:'hive',opening:'hive'},
 '90061':{turnStart:['slotFlights'],...slot,prizeCrew:true},
 '90102':{turnStart:['kraken'],...night,phenomena:'scatter',mission:'mines'},
 '90103':{turnStart:['scuttle'],board:'prizes',standard:true,fleet:'pursuit',opening:'pursuit'},
 '90104':{turnStart:['visionsPatrol'],visions:true,preferEscape:true,...broken,...cool},
 '90121':{standard:true,fleet:'final',opening:'final',heat:'none'},
 '90125':{holdDaemon:true,preferEscape:true,standard:true,fleet:'tears',opening:'tears',heat:'oblique'},
 '90145':{turnStart:['solDrift','silentStrike'],...sol,fleet:'stones',opening:'stones'},
 '90185':{turnStart:['corsairs'],standard:true,fleet:'grace',opening:'grace',...cool},
 '90201':{...expedition,second:true,standard:true,phenomena:'scatter',opening:'lytanStand',turnStart:['heroesArrive']},
 '90501':{turnStart:['regrow'],...night,phenomena:'scatter',mission:'rescue'},
 '90502':{dress:['mantis'],turnStart:['mantisMove','mantisAlarm'],drive:{...warpEntries.edge,yard:'city496'},settlement:'mantis',standard:true,fleet:'mantis',opening:'mantis'}
}

/* Absent optional flags are not numbers. Read modifiers through this boundary. */
export const standbyPenalty=(plan,turn)=>turn===1?(plan.standbyPenalty??0):0

/* The early penalty lasts through the third turn, unlike the one-turn standby modifier. */
export function earlyPenalty(plan,turn,defending){
 return defending&&turn<=3?(plan.defenderPenalty??0):0
}
