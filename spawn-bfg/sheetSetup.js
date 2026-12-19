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
export const setupByCode={
 ...chapters,
 '40111':{transports:'solar'},
 '40006':{transports:'allied',rollConvoy:true},
 '10103':{stoneStorm:true},
 '90046':{salvageField:true},
 '10102':{recon:true},
 '90101':{warpEdge:true},
 '70011':{cacheHunt:true},
 '10025':{intactOrbit:true,orbitWatch:true},
 '10029':{zoneTasks:true,orbitWatch:true},
 '10256':{spacePower:true,entry:'flank'},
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
 '10021':{guardFlag:true},
 '10171':{anomaly:true,standard:true},
 '10241':{muster:'thebes',zone:5,opening:'thebes'},
 '10276':{huntWing:true,standard:true,fleet:'hunt',opening:'hunt',zone:2,...sunward},
 '10416':{standard:true,deadline:true},
 '10501':{standard:true,fleet:'horizon',names:['TAU','NOVAMARINES'],formation:true,terrain:'horizon',zone:4},
 '10506':{...broken,lateZone:5},
 '10511':{standard:true,fleet:'veil',opening:'veil',...cool,phenomena:'optional'},
 '10516':{drive:warpEntries.deployed,standard:true,fleet:'allies',opening:'allies',zone:2},
 '20006':expedition,
 '20111':{entry:'trap',standard:true,fleet:'rising',opening:'rising',brood:'rising'},
 '30011':{custom:true,initiative:'breakthrough',phenomena:'place'},
 '30016':{evacuation:true,choice:'evacuation',zone:2,phenomena:'scatter',airRaid:true},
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
 '60216':{standard:true,fleet:'annual',prologue:'annual'},
 '60502':{...siege,belt:'bairsten'},
 '60503':{...siege,belt:'corona'},
 '70001':{...strike,bridge:true,strikeCaptain:{hull:'murder',title:'Master DuPouzin',ld:8,rerolls:2}},
 '70101':{board:'supplies',defenderPenalty:2,standard:true,fleet:'supply',opening:'supply',zone:4,heat:'outer',names:['HUNTERS','CONVOY']},
 '70111':{strikeCaptain:{hull:'smstrike',title:'Captain Veliaz',name:'Daedalus',ld:9,rerolls:1},heat:'noneNebula',nebula:{sectors:3,slow:10},fixedMuster:true,huntMap:{half:6,tau:[-2,2],marine:[2,4],escape:[5,-5]},drive:warpEntries.mapped,silentStrike:true,noWithdrawal:true,...strike,bridge:true},
 '70141':{standard:true,choice:'prototype',fleet:'prototype',opening:'prototype',skipField:true},
 '70211':{entry:'lanes',standard:true,fleet:'clash',opening:'clash',phenomena:'scatter'},
 '70501':{...scan,custom:true},
 '70506':{...scan,historicalWing:true},
 '70511':{chapterPilot:true,preferEscape:true,standard:true,fleet:'comet',terrain:'comet'},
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
