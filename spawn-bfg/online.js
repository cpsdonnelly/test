import {restoredExpiry,restoreDisplay,clearingSide,lostSignal,resumeSignal,allowance,clockText,windowFor,tickClock} from './duelClock.js'
import {settleDraw} from './duelChoices.js'
import {compareInitiative,initiativeEdge,initiativeSpeed,bagMode} from './activationOrders.js'
import {beaconWin,beaconRules} from './rules.js'
import {rescueBonus,flagshipRestricted} from './rules.js'
import {cargoPoints,lineRules,lineAllowance,breachReport} from './rules.js'
import {binding} from './controls181.js'
import {charter67,addFreight,missionExit} from './missions.js'
import {yard253} from './fittings253.js'
import {settings181} from './controls181.js'
let preferences181=false
import { winLine } from './honours.js'
import {footprint} from "./bases.js"
import {officer79,squad79,fractionVP,unitVP,scoreHull79} from './victory.js'
import {campaigns,citations} from './citations.js'
import { medal, postDuel, settle, profile, sink, rating, carrier, recordOf } from "./honours.js"
import { capture, duelResult,browse188 } from "./chronicle.js"
import { fee46, allowed46, limit46 } from './mineFits.js'
// Fleet duel. Each captain owns one append-only order book. An entry is one phase,
// one byte per formation. Neither simulation runs ahead of the shorter book.
export const schema={pending1415:"bool",direct1414:"player",reserved1380:"player",mob1331:'u8',lead1331:'bool',roll1330:'bool',flag1330:'u8',variant1278:'u32',clash1271:'bool',short1270:'bool',rules391:"u8",repeatContest:"bool",tieVotes:"u32[]",roundOrder:"bool",rankTie:"bool",pickGroup:"bool",steps391:"u8",target391:"thing",startElo:'u32',infected:'bool',map109:'u32',chart1253:'u32[96]',vote109:'u8',role109:'u8',privateMatch:'bool',list:'u8',since:'f32',salt:'u32',peer:'thing',foe:'u32',sweep208:'u16[70]',orders:'u16[100]',split1312:'u32[300]',more1313:'u32[900]',air276:'u8[750]',count:'u32',limit1407:'u8',untimed:'bool',dial:'u32',revision:'u32',running:'u8',ticked:'u32',frozen:'bool',goldTime:'i32',violetTime:'i32',pauseAt:'u32',resumeAt:'u32',verdictClock:'u8',decisions:'u8[]',sequence1411:'u16[]',extra1407:'u32[]',quit:'bool',fit:'u8[11]'}
let seat=null, battle=null, ui={}, localThings=[], turn=0, chosen=0, draft=[], aim107=[], patrol=false, coverPick=[], retreat=false, confirm=false, grace=0
const hide='display:none;', gold='#ffdb80', ice='#95ddff'
let drawn=new Set(),previous1336=new Set()
function retire1336(){
 for(const id of previous1336)if(!drawn.has(id)&&ui[id]&&ui[id].style!==hide)ui[id].style=hide
 const spare=previous1336;previous1336=drawn;drawn=spare
}
let generation664=null
function refresh664(){
 if(generation664===globalThis.bfgBoxes)return
 generation664=globalThis.bfgBoxes
 const boxes=new Set(having('style'))
 for(const id in ui)if(!boxes.has(ui[id]))delete ui[id]
}
const duelKeys1276={lock:'go',auto208:'go',leave:'menu',replay1275:'rp',copy188:'combine',air257:'craft',which259:'alt',cap:'board',fish:'torp',reload:'o6',retry:'yes',screen98:'orbit'}
// Context shortcuts. K remains the indexed action sheet for every other visible press.
Object.assign(duelKeys1276,{
 invite:'tbl',party12550:'o1',party12551:'o2',party12552:'o3',partyMore1274:'more',room1255:'tbl',clear1412:'undo',reset1412:'undo',back1412:'menu',splitOrder:'combine',
 split1312back:'menu',split1312system:'next',split1312page:'more',split1312cancel:'undo',split1312ok:'go',sheet1314back:'undo',sheet1314save:'go',sheet1314title:'more',
 adPrev:'prior',adNext:'more',adLock:'go',adOut:'menu',mobtrue:'yes',mobfalse:'no',
 settings391:'alt',map1273:'tbl',accept391:'go',clashgo:'go',clashback:'undo',
 turn14070:'port',turn14071:'speed',turn14072:'star',prev1399:'prior',next1399:'more',reset1399:'undo',cancel:'menu',next1398:'more',next1249:'more',search1274:'speed',custom1398:'combine',default1398:'dis',close1406:'menu'
})
const slots1413=['o1','o2','o3','o4','o5','o6','aux0','aux1','aux2','aux3','aux4']
for(const [i,k] of slots1413.entries()){
 for(const base of ['fac1270','list1398','sheet1399','host391','pick1273','option1406','cmd1412','clashship','pickhull1271','fleet1270'])duelKeys1276[base+i]=k
 if(i<4){duelKeys1276['size1397'+(i+1)]=k;duelKeys1276['filter1406'+i]=['alt','combine','dis','board'][i]}
 if(i<3){duelKeys1276['split1312q'+i]=k;duelKeys1276['split1312minus'+i]=slots1413[i+3];duelKeys1276['split1312plus'+i]=slots1413[i+6]}
}
let key1276
function box(id,text,where,button=false,col=gold,trim=""){
 drawn.add(id)
 let b=ui[id]; if(!b) b=ui[id]=spawn(id==='sub1399'?{style:hide,scroll:{}}:button?{style:hide,press:{}}:{style:hide})
 if(where.includes('--duel-row')){const H=canvas.safeArea?.[3]||canvas.height,step=Math.min(58,(H-8)/8),fs=Math.min(canvas.width<650?12:15,Math.floor((step-8)/2.25));trim+=`;font-size:${fs}px;line-height:1.1;padding:3px;min-height:${step-5}px;display:flex;align-items:center;justify-content:center;`}
 if(canvas.height<480&&/^(status|help|g[0-4]|o[0-4]|lock|leave|cap|fish|reload|retry|air257|which259)$/.test(id))trim+=';font-size:11px;line-height:1.08;padding:5px 1px;'
 if(canvas.height<480&&canvas.width>=canvas.height*1.9){
 const col=Math.min(166,Math.floor((canvas.width-canvas.height*.94)/2)-60),west='left:calc(env(safe-area-inset-left) + 5px);',east='right:calc(env(safe-area-inset-right) + 5px);',span=`width:${col}px;`,pitch=Math.min(40,(canvas.height-55)/6)
 if(/^g[0-4]$/.test(id))where=west+span+`top:${48+Number(id[1])*pitch}px;`
 if(/^o[0-4]$/.test(id)||id==='lock')where=east+(id==='o0'?`margin-right:79px;width:${Math.max(48,col-79)}px;`:span)+`top:${8+(id==='lock'?5:Number(id[1]))*pitch}px;height:${pitch-4}px;`
 if(['cap','reload','fish','retry'].includes(id))where=(id==='fish'||id==='retry'?east:west)+span+'bottom:calc(env(safe-area-inset-bottom) + 6px);'
 if(id==='help')where='bottom:calc(env(safe-area-inset-bottom) + 4px);left:50%;transform:translateX(-50%);width:44%;'
 if(id==='status')where='top:3px;left:50%;transform:translateX(-50%);width:44%;' 
 if(id==='which259'||id==='air257')where='bottom:calc(env(safe-area-inset-bottom) + 42px);left:'+(id==='which259'?31:51)+'%;width:18%;'
 // Fire commands share a horizontal strip between the two formation columns.
 if(id==='screen98'||id==='nearest1413'||id==='clear1412'||id==='splitOrder'){
  const x=id==='screen98'?26:id==='nearest1413'?41:id==='clear1412'?51:61
  where=`bottom:calc(env(safe-area-inset-bottom) + 42px);left:${x}%;width:calc(${id==='screen98'?15:id==='splitOrder'?13:10}% - 4px);`
  trim+=';font-size:11px;line-height:13px;height:34px;padding:3px 1px;display:flex;align-items:center;justify-content:center;'
 }
 }
 if(canvas.height<480&&id==='status')trim+=';padding:1px 2px;line-height:11px;white-space:pre;overflow:hidden;max-height:38px;'
 if(canvas.height<420&&id==='choiceTitle')trim+=';font-size:13px;line-height:16px;padding:4px;'
 if(canvas.height<420&&id.startsWith('pickUnit'))trim+=';font-size:13px;padding:4px;white-space:nowrap;overflow:hidden;'
 const style=`position:absolute;z-index:20;${where};font:bold ${canvas.width<650?11:14}px Georgia,serif;line-height:1.4;white-space:pre-line;text-align:center;color:${col};padding:8px 5px;background:linear-gradient(#312939,#120f19);border:1px solid ${button?'#bc9049':'#64506b'};box-shadow:0 3px 12px #0009;border-radius:5px;${button?'&:hover {filter:brightness(1.5);}':'pointer-events:none;'}${trim}`
 if(b.style!==style)b.style=style;if(b.text!==text){b.text=text;if(id==='sub1399')b.scroll.y=0}
 const action=duelKeys1276[id]||(/^o[0-4]$/.test(id)?'o'+(1+Number(id[1])):/^g[0-4]$/.test(id)?'aux'+id[1]:null)
 return button&&(globalThis.deckPress1046(b)||!!(action&&key1276?.(action)))
}
function logbook(){for(const q of having('signal'))if(q.player===me)return q.signal}
function record(B){const r=logbook();if(!r)return;const o=seat.online;const previousSalt=r.salt;r.direct1414=o.direct1414||null;
 if(previousSalt!==o.salt){r.noticeSalt=0;r.noticeAgainst=0;r.noticeElo=0;r.draft208=[];if(r.finishedAgainst)archiveClock(r);r.finishedAgainst=0;}r.untimed=o.untimed;r.dial=o.dial;r.revision=o.revision;r.running=o.running;r.ticked=o.ticked;r.frozen=o.frozen;r.goldTime=o.goldTime;r.violetTime=o.violetTime;r.pauseAt=o.pauseAt;r.resumeAt=o.resumeAt;r.verdictClock=o.verdictClock;r.limit1407=o.limit1407||0;if(previousSalt!==o.salt)r.tieVotes=Array.from(o.tieVotes||[]);if(previousSalt!==o.salt)r.decisions=Array.from(o.decisions||[]);if(previousSalt!==o.salt)r.sequence1411=Array.from(o.sequence1411||[])
 if(pending1407&&pending1407.salt===o.salt){o.extra1407=pending1407.data;r.extra1407=pending1407.data;pending1407=null}else if(previousSalt!==o.salt)r.extra1407=Array.from(o.extra1407||[])

 // A fresh duel must not resume into a previous captain’s later orders or flights.
 if(previousSalt!==o.salt){for(const field of ['orders','sweep208','air276','split1312','more1313'])if(r[field])for(let i=0;i<r[field].length;i++)if(r[field][i])r[field][i]=0}
 r.lead1331=!!o.lead1331;r.mob1331=o.mob1331||0;r.roll1330=!!o.roll1330;r.flag1330=o.flag1330||0;r.variant1278=o.variant1278||0;r.clash1271=!!o.clash1271;r.short1270=!!o.short1270;r.rules391=o.rules391||0;r.repeatContest=!!o.repeatContest;r.roundOrder=!!o.roundOrder;r.rankTie=!!o.rankTie;r.pickGroup=!!o.pickGroup;r.steps391=o.steps391||0;r.map109=o.map109;if(r.chart1253&&o.chart1253)for(let i=0;i<96;i++)r.chart1253[i]=o.chart1253[i];r.vote109=o.vote109;r.startElo=o.startElo;r.infected=o.infected;r.privateMatch=o.privateMatch;r.list=o.list;for(let i=0;i<11;i++)r.fit[i]=o.fit[i];r.salt=o.salt;r.foe=B.books[1-B.side].online.salt;r.side=B.side;r.since=o.since;const entries1397=o.rules391===5?Math.min(20,2*Math.floor(o.count/4)+Math.max(0,Math.min(2,o.count%4-2*B.side+1))):o.count+Number(!!o.rules391&&o.count<20);for(let i=0;i<Math.min(100,5*entries1397);i++)r.orders[i]=o.orders[i];if(r.sweep208&&o.sweep208)for(let i=0;i<70;i++)r.sweep208[i]=o.sweep208[i];if(r.air276&&o.air276){const updated=o.rules391!==5&&previousSalt===o.salt&&r.count<=o.count?Math.floor(r.count/2)*75:0;for(let i=updated;i<75*Math.min(10,Math.ceil(entries1397/2));i++)if(r.air276[i]!==o.air276[i])r.air276[i]=o.air276[i];}if(r.split1312&&o.split1312)for(let i=0;i<300;i++)if(r.split1312[i]!==o.split1312[i])r.split1312[i]=o.split1312[i];if(r.more1313&&o.more1313){const from=o.rules391!==5&&previousSalt===o.salt&&r.count<=o.count?Math.floor(r.count/2)*90:0;for(let i=from;i<Math.min(900,90*Math.ceil(entries1397/2));i++)if(r.more1313[i]!==o.more1313[i])r.more1313[i]=o.more1313[i]}r.count=o.count}
function exit(h,lost=false){
 h.marks.fill(0);for(let i=8;i<48;i++)h.marks[i*4+2]=-1;for(let i=50;i<56;i++)h.marks[i*4+3]=-1;gpu.writeBuffer(h.marks);h.clear()
 if(!lost&&battle){const r=logbook();if(r&&r.salt===seat?.online?.salt||r&& !seat){r.foe=0;r.count=0}}
 selecting=true;home110=false;edit=null;wing=false;host391=null;confirm391=false;logbook().route=0;if(seat?.online)destroy(seat);seat=null;battle=null;for(const t of localThings)destroy(t);localThings=[]
 for(const b of Object.values(ui))destroy(b);ui={};previous1336.clear();drawn.clear();vector257=[];air276=[];held=[];confirm=false;turn=0;chosen=0;patrol=false;coverPick=[];aim107=[];draft=[];grace=0;retreat=false
}
let leaf=0;let selecting=false, mineTab=false
// Keep 1–5 stable for original books. Mine purchases are fixed, rebalanced variants,
// not a free switch on the table. Last column: converted formation indices.
const options=[
 ['Gothic','gothic','mars dominator lunar lunar','firestorm firestorm firestorm firestorm','Task Force Agripinaa'],
 ['Incursion','incursion','desolator murder murder slaughter','infidel infidel infidel iconoclast','Scourge of the Warp'],
 ['Armageddon','armageddon','mars dictator tyrant tyrant','sword sword sword','The Steel Vigil'],
 ['Bastion','bastion','overlord dictator lunar tyrant','firestorm firestorm cobra cobra firestorm','Wardens of the Gate'],
 ['13th Crusade','crusade13','desolator carnage carnage slaughter fanatic','','The Despoiler’s Host'],
 ['Gothic','gothic','mars dominator lunar lunar','cobra cobra cobra cobra','Gothic Mine Patrol',[0]],
 ['Incursion','incursion','desolator devastation murder slaughter','infidel infidel iconoclast','The Ashen Snare',[1]],
 ['Armageddon','armageddon','mars dictator lunar tyrant','sword sword sword','Armageddon Patrol',[1]],
 ['Bastion','bastion','mars dictator tyrant tyrant','cobra cobra cobra','Cadian Picket',[0,1]],
 ['13th Crusade','crusade13','styx devastation carnage slaughter fanatic','','The Styx Veil',[0]],
 ['Crusade','crusade','smbarge smstrike vanguard vanguard','gladius gladius hunter','Sons of the Void'],
 ['Explorator','explorator','mlunar mgothic mtyrant mendeavour','sword sword sword sword sword','The Iron Covenant'],
 ["Bakka","bakka","","","TYRANT \u00b7 9 ships",null,["lunar","gothic","tyrant"]],
 ["Wolf-Pack Pirates","wolf509","","","MURDER \u00b7 12 ships",null,["murder","slaughter","smstrike"]],
 ["Expedition","expedition","","","RTGALLEON \u00b7 12 ships",null,["lunar","tyrant","carnage","murder"]],
 ["Ordo Malleus","banisher","","","INQCRUISER \u00b7 7 ships",null,["gkstrike"]],
 ["Grey Knights","banishergk","","","GKBARGE \u00b7 7 ships",null,["gkstrike"]],
 ["Green Tide","greentide","","","TERRORSHIP \u00b7 17 ships",null,["terrorship","killkroozer","basha"]],
 ["Harvest","harvest","","","SCYTHE \u00b7 10 ships",null,[]],
 ["Corsairs","corsair","","","ECLIPSE \u00b7 7 ships",null,["aurora","solaris"]],
 ["Hive Fleet","hivefleet","","","CHARYBDIS \u00b7 19 ships",null,["scylla","prowler","carnivore","guardian"]],
 ["Kor\u2019or\u2019vesh","kororvesh","","","CUSTODIAN \u00b7 10 ships",null,["protector","emissary","hero4","trader62"]],
 ["Renegades","renegades","","","REPULSIVE \u00b7 7 ships",null,["carnage","inferno","murder","slaughter","smstrike"]],
 ["Raiders","kabal5","","","FIEND5 \u00b7 9 ships",null,[]],
 ["Dynasty","dynasty","","","CAIRN \u00b7 5 ships",null,[]],
 ["Merchant Fleet","merchantfleet","","","EXPLORER4 \u00b7 8 ships",null,["hero4","trader62","protector","emissary"]],
 ["Craftworld","craftworld","","","DRAGON4 \u00b7 6 ships",null,["wraith4"]],
 ["Vanguard","vanguard4","","","PROWLER \u00b7 9 ships",null,["prowler"]],
 ["Gestating","gestating","","","SCYLLA \u00b7 16 ships",null,["scylla","guardian","prowler","carnivore"]]
]
const starters1284={"bakka":{"team":0,"list":"bakka","cmd":true,"units":[{"ships":["tyrant"]},{"ships":["tyrant"]},{"ships":["dauntless"]},{"ships":["dauntless"]},{"ships":["endeavour"]},{"ships":["endeavour"]},{"ships":["sword","sword","sword"]}],"adm":{"u":0,"s":0},"rank":1,"full":true},"wolf509":{"team":0,"list":"wolf509","cmd":true,"units":[{"ships":["murder"]},{"ships":["fra509"]},{"ships":["slaughter"]},{"ships":["stry509"]},{"ships":["infidel","infidel","infidel"]},{"ships":["havoc","havoc","havoc"]},{"ships":["havoc","iconoclast"]}],"adm":{"u":0,"s":0},"full":true,"rank":0},"expedition":{"team":0,"list":"expedition","cmd":true,"units":[{"ships":["rtgalleon"]},{"ships":["rtbrig"]},{"ships":["endeavour"]},{"ships":["tyrant"]},{"ships":["rtconveyor"]},{"ships":["rtcarrack"]},{"ships":["rtcaravel","rtcaravel","rtcaravel","rtcaravel","rtcaravel","rtcaravel"]}],"adm":{"u":0,"s":0},"full":true,"rank":0},"banisher":{"team":0,"list":"banisher","cmd":true,"units":[{"ships":["inqcruiser"]},{"ships":["inqcruiser"]},{"ships":["gkstrike"]},{"ships":["gkstrike"]},{"ships":["cobra","cobra","sword"]}],"adm":{"u":0,"s":0},"full":true,"rank":0},"banishergk":{"team":0,"list":"banishergk","cmd":true,"units":[{"ships":["gkbarge"]},{"ships":["gkstrike"]},{"ships":["gkstrike"]},{"ships":["gknova","gkhunter"]},{"ships":["gkgladius","gkgladius"]}],"adm":{"u":0,"s":0},"full":true,"rank":0},"greentide":{"team":0,"list":"greentide","cmd":true,"units":[{"ships":["terrorship"]},{"ships":["killkroozer"]},{"ships":["killkroozer"]},{"ships":["killkroozer"]},{"ships":["onslaught","onslaught","onslaught"]},{"ships":["savage","savage","savage","savage","savage","savage"]},{"ships":["brute","brute","brute","brute"]}],"adm":{"u":0,"s":0},"full":true,"rank":0},"harvest":{"team":0,"list":"harvest","cmd":true,"units":[{"ships":["scythe"]},{"ships":["scythe"]},{"ships":["dirge","dirge","dirge","dirge"]},{"ships":["jackal","jackal","jackal","jackal"]}],"adm":{"u":0,"s":0},"full":true,"rank":0},"corsair":{"team":0,"list":"corsair","cmd":true,"units":[{"ships":["eclipse"]},{"ships":["shadow"]},{"ships":["aurora"]},{"ships":["solaris"]},{"ships":["hellebore","aconite","aconite"]}],"adm":{"u":0,"s":0},"full":true,"rank":0},"hivefleet":{"team":0,"list":"hivefleet","cmd":true,"units":[{"ships":["charybdis"]},{"ships":["scylla"]},{"ships":["prowler"]},{"ships":["carnivore"]},{"ships":["edrone","edrone","edrone","edrone","edrone","edrone","edrone","vdrone","vdrone"]},{"ships":["edrone","edrone","edrone","edrone","kraken","kraken"]}],"adm":{"u":0,"s":0},"full":true,"rank":0},"kororvesh":{"team":0,"list":"kororvesh","cmd":true,"units":[{"ships":["custodian"]},{"ships":["emissary"]},{"ships":["emissary"]},{"ships":["castellan","castellan","castellan"]},{"ships":["castellan","castellan","castellan"]},{"ships":["emissary"]}],"adm":{"u":0,"s":0},"full":true,"rank":0},"renegades":{"team":0,"list":"renegades","cmd":true,"units":[{"ships":["repulsive"]},{"ships":["inferno"]},{"ships":["murder"]},{"ships":["slaughter"]},{"ships":["heretic"]},{"ships":["havoc","iconoclast"]}],"adm":{"u":0,"s":0},"rank":1,"full":true},"kabal5":{"units":[{"ships":["fiend5"],"up":["incubi5"]},{"ships":["bleak5"],"up":["witch5","dracon5"]},{"ships":["fang5","fang5","fang5"],"up":[]},{"ships":["hook5","hook5","hook5","hook5"],"up":[]}],"rank":0,"team":0,"list":"kabal5","owner":0,"cmd":true,"adm":{"u":0,"s":0},"extra5":true,"full":true},"dynasty":{"units":[{"ships":["cairn"],"up":["nightField","bloodNano"]},{"ships":["shroud"],"up":["khopesh","cartouche"]},{"ships":["shroud"],"up":["khopesh","cartouche"]},{"ships":["dirge","dirge"],"up":[]}],"rank":0,"team":0,"list":"dynasty","owner":0,"cmd":true,"adm":{"u":0,"s":0},"full":true},"merchantfleet":{"team":0,"list":"merchantfleet","cmd":true,"units":[{"ships":["explorer4"]},{"ships":["hero4"],"up":["tigerHero"]},{"ships":["hero4"]},{"ships":["hero4"]},{"ships":["orca4","orca4","orca4"]},{"ships":["messenger4"]}],"adm":{"u":0,"s":0},"full":true,"rank":0},"craftworld":{"team":0,"list":"craftworld","cmd":true,"units":[{"ships":["dragon4"],"up":["cwB"]},{"ships":["wraith4"],"up":["cwL","cwB"]},{"ships":["wraith4"],"up":["cwB"]},{"ships":["wraith4"],"up":["cwL"]},{"ships":["hunt4","hunt4"]}],"adm":{"u":0,"s":0},"full":true,"rank":2},"vanguard4":{"team":0,"list":"vanguard4","cmd":true,"units":[{"ships":["prowler"]},{"ships":["prowler"]},{"ships":["prowler"]},{"ships":["prowler"]},{"ships":["prowler"]},{"ships":["prowler"]},{"ships":["prowler"]},{"ships":["prowler"]},{"ships":["prowler"]}],"adm":{"u":0,"s":0},"full":true,"rank":0},"gestating":{"team":0,"list":"gestating","cmd":true,"units":[{"ships":["scylla"],"up":["spore5"]},{"ships":["scylla"],"up":["spore5"]},{"ships":["guardian"]},{"ships":["guardian"]},{"ships":["prowler"]},{"ships":["carnivore"]},{"ships":["edrone","edrone","edrone","edrone","edrone"]},{"ships":["edrone","edrone","edrone","edrone","edrone"]}],"adm":{"u":0,"s":0},"full":true,"rank":0}}
const swaps1285={"bakka":[[[2,"endurance",1]],[[2,"endeavour",1]],[[4,"endurance",1]],[[6,"firestorm",1]],[[6,"firestorm",2]],[[6,"firestorm",3]],[[6,"nhavoc",1]],[[6,"nhavoc",2]],[[6,"nhavoc",3]],[[6,"viper",1]],[[6,"viper",2]],[[6,"viper",3]],[[0,"dominion",1],[1,"siluria",1]],[[0,"endurance",1],[1,"mdictator",1]],[[0,"mdictator",1],[1,"endeavour",1]],[[2,"endurance",1],[3,"endurance",1]],[[2,"endurance",1],[3,"endeavour",1]],[[2,"endurance",1],[4,"endurance",1]],[[2,"endurance",1],[6,"firestorm",1]],[[2,"endurance",1],[6,"firestorm",2]],[[2,"endurance",1],[6,"firestorm",3]],[[2,"endurance",1],[6,"nhavoc",1]],[[2,"endurance",1],[6,"nhavoc",2]],[[2,"endurance",1],[6,"nhavoc",3]],[[2,"endurance",1],[6,"viper",1]],[[2,"endurance",1],[6,"viper",2]],[[2,"endurance",1],[6,"viper",3]],[[2,"endeavour",1],[3,"endeavour",1]],[[2,"endeavour",1],[6,"firestorm",1]],[[2,"endeavour",1],[6,"firestorm",2]],[[2,"endeavour",1],[6,"firestorm",3]],[[2,"endeavour",1],[6,"nhavoc",1]]],"wolf509":[[[4,"fang5",3]],[[4,"spike5",3]],[[5,"rtcutter",3]],[[5,"ravager",3]],[[5,"grunt",3]],[[6,"onslaught",2]],[[6,"zzons",2]],[[0,"slaughter",1],[5,"infidel",1]],[[0,"rtgcarrier",1],[4,"rtcaravel",3]],[[2,"murder",1],[4,"havoc",1]],[[2,"smstrike",1],[4,"rtcarrier",1]],[[2,"smstrike",1],[4,"rtmonitor",1]],[[2,"smstrike",1],[6,"infidel",2]],[[2,"smstrike",1],[6,"fang5",2]],[[2,"smstrike",1],[6,"spike5",2]],[[2,"fanatic",1],[4,"rtcarrier",2]],[[2,"fanatic",1],[4,"rtmonitor",2]],[[2,"fanatic",1],[6,"nightshade",2]],[[2,"fanatic",1],[6,"hemlock",2]],[[2,"fanatic",1],[6,"defender62",2]],[[2,"fanatic",1],[6,"messenger4",2]],[[2,"schismatic",1],[4,"rtcarrier",2]],[[2,"schismatic",1],[4,"rtmonitor",2]],[[2,"schismatic",1],[6,"nightshade",2]],[[2,"schismatic",1],[6,"hemlock",2]],[[2,"schismatic",1],[6,"defender62",2]],[[2,"schismatic",1],[6,"messenger4",2]],[[2,"heretic",1],[5,"nightshade",3]],[[2,"heretic",1],[5,"hemlock",3]],[[2,"heretic",1],[5,"defender62",3]],[[2,"heretic",1],[5,"messenger4",3]],[[4,"havoc",2],[6,"havoc",2]]],"expedition":[[[2,"dauntless",1]],[[0,"rtgcarrier",1],[2,"siluria",1]],[[0,"rtbrig",1],[5,"tyrant",1]],[[1,"rtgalleon",1],[3,"rtcarrack",1]],[[1,"dauntless",1],[3,"lunar",1]],[[1,"dauntless",1],[3,"carnage",1]],[[1,"endeavour",1],[3,"lunar",1]],[[1,"endeavour",1],[3,"carnage",1]],[[2,"rtbrig",1],[3,"murder",1]],[[2,"siluria",1],[6,"rtsloop",1]],[[3,"rtbrig",1],[5,"siluria",1]],[[3,"rtbrig",1],[6,"rtsloop",6]],[[4,"lunar",1],[6,"rtsloop",2]],[[4,"carnage",1],[6,"rtsloop",2]],[[4,"murder",1],[6,"rtsloop",3]]],"banisher":[{"units":[{"ships":["inqcruiser"]},{"ships":["gkstrike"]},{"ships":["gkstrike"]},{"ships":["cobra","cobra","sword"]},{"ships":["gkstrike"]},{"ships":["cobra","cobra"]}],"rank":1,"adm":{"u":0,"s":0}},{"units":[{"ships":["inqcruiser"]},{"ships":["gkstrike"]},{"ships":["gkstrike"]},{"ships":["cobra","cobra","sword"]},{"ships":["gknova","gknova"]},{"ships":["gknova","gknova","gknova"]}],"rank":1,"adm":{"u":0,"s":0}},{"units":[{"ships":["inqcruiser"]},{"ships":["gkstrike"]},{"ships":["gkstrike"]},{"ships":["cobra","cobra","sword"]},{"ships":["gknova","gknova"]},{"ships":["gkgladius","gkgladius","gkgladius","gkgladius"]}],"rank":0,"adm":{"u":0,"s":0}},{"units":[{"ships":["inqcruiser"]},{"ships":["gkstrike"]},{"ships":["gkstrike"]},{"ships":["cobra","cobra","sword"]},{"ships":["gknova","gknova"]},{"ships":["gkhunter","gkhunter","gkhunter","gkhunter"]}],"rank":0,"adm":{"u":0,"s":0}},{"units":[{"ships":["inqcruiser"]},{"ships":["gkstrike"]},{"ships":["gkstrike"]},{"ships":["cobra","cobra","sword"]},{"ships":["gknova","gknova","gknova"]},{"ships":["cobra","cobra","cobra"]}],"rank":1,"adm":{"u":0,"s":0}},{"units":[{"ships":["inqcruiser"]},{"ships":["gkstrike"]},{"ships":["gkstrike"]},{"ships":["cobra","cobra","sword"]},{"ships":["gknova","gknova","gknova","gknova"]},{"ships":["firestorm","firestorm"]}],"rank":0,"adm":{"u":0,"s":0}},{"units":[{"ships":["inqcruiser"]},{"ships":["gkstrike"]},{"ships":["gkstrike"]},{"ships":["cobra","cobra","sword"]},{"ships":["gknova","gknova","gknova","gknova"]},{"ships":["sword","sword"]}],"rank":0,"adm":{"u":0,"s":0}},{"units":[{"ships":["inqcruiser"]},{"ships":["gkstrike"]},{"ships":["gkstrike"]},{"ships":["cobra","cobra","sword"]},{"ships":["gkgladius","gkgladius"]},{"ships":["gkgladius","gkgladius","gkgladius"]}],"rank":2,"adm":{"u":0,"s":0}}],"banishergk":[[[4,"gkhunter",1]],[[4,"gkhunter",2]],[[3,"gknova",2],[4,"firestorm",1]],[[3,"gknova",2],[4,"sword",1]],[[3,"gkgladius",2],[4,"gknova",1]],[[3,"firestorm",1],[4,"gknova",2]],[[3,"sword",1],[4,"gknova",2]]],"greentide":[[[4,"zzons",1]],[[4,"zzons",2]],[[4,"zzons",3]],[[0,"killkroozer",1],[5,"onslaught",4]],[[0,"killkroozer",1],[5,"ravager",2]],[[0,"killkroozer",1],[5,"grunt",2]],[[0,"killkroozer",1],[5,"zzons",4]],[[0,"killkroozer",1],[6,"savage",4]],[[0,"killkroozer",1],[6,"onslaught",2]],[[0,"killkroozer",1],[6,"zzons",2]],[[1,"terrorship",1],[4,"brute",2]],[[1,"terrorship",1],[5,"brute",4]],[[1,"basha",1],[6,"ravager",3]],[[1,"basha",1],[6,"grunt",3]],[[4,"savage",1],[6,"savage",1]],[[4,"savage",2],[5,"ravager",1]],[[4,"savage",2],[5,"grunt",1]],[[4,"savage",2],[6,"savage",2]],[[4,"savage",2],[6,"zzons",1]],[[4,"savage",3],[6,"savage",3]],[[4,"savage",3],[6,"ravager",1]],[[4,"savage",3],[6,"grunt",1]],[[4,"ravager",1],[5,"brute",1]],[[4,"ravager",2],[5,"brute",2]],[[4,"ravager",3],[5,"brute",3]],[[4,"brute",1],[5,"onslaught",2]],[[4,"brute",1],[5,"grunt",1]],[[4,"brute",1],[5,"zzons",2]],[[4,"brute",2],[5,"onslaught",4]],[[4,"brute",2],[5,"grunt",2]],[[4,"brute",2],[5,"zzons",4]],[[4,"brute",3],[5,"onslaught",6]]],"harvest":[{"units":[{"ships":["scythe"]},{"ships":["dirge","dirge","dirge","dirge"]},{"ships":["jackal","jackal","jackal","jackal"]},{"ships":["shroud"]},{"ships":["jackal","jackal"]}],"rank":0,"adm":{"u":0,"s":0}},{"units":[{"ships":["scythe"]},{"ships":["dirge","dirge","dirge","dirge"]},{"ships":["jackal","jackal","jackal","jackal"]},{"ships":["shroud"]},{"ships":["dirge","dirge","dirge"]}],"rank":0,"adm":{"u":0,"s":0}},{"units":[{"ships":["scythe"]},{"ships":["dirge","dirge","dirge","dirge"]},{"ships":["jackal","jackal","jackal","jackal"]},{"ships":["jackal","jackal"]},{"ships":["dirge","dirge"]}],"rank":2,"adm":{"u":0,"s":0}},{"units":[{"ships":["scythe"]},{"ships":["dirge","dirge","dirge","dirge"]},{"ships":["jackal","jackal","jackal","jackal"]},{"ships":["dirge","dirge"]},{"ships":["dirge","dirge","dirge"]}],"rank":2,"adm":{"u":0,"s":0}},{"units":[{"ships":["scythe"]},{"ships":["scythe"]},{"ships":["dirge","dirge","dirge","dirge"]},{"ships":["jackal","jackal"]},{"ships":["dirge","dirge","dirge"]}],"rank":0,"adm":{"u":0,"s":0}},{"units":[{"ships":["scythe"]},{"ships":["scythe"]},{"ships":["dirge","dirge","dirge","dirge"]},{"ships":["dirge","dirge"]},{"ships":["dirge","dirge","dirge","dirge"]}],"rank":0,"adm":{"u":0,"s":0}},{"units":[{"ships":["scythe"]},{"ships":["jackal","jackal","jackal","jackal"]},{"ships":["jackal","jackal"]},{"ships":["jackal","jackal","jackal","jackal"]}],"rank":2,"adm":{"u":0,"s":0}},{"units":[{"ships":["scythe"]},{"ships":["jackal","jackal","jackal","jackal"]},{"ships":["jackal","jackal","jackal","jackal"]},{"ships":["dirge","dirge","dirge"]}],"rank":2,"adm":{"u":0,"s":0}}],"corsair":[[[0,"shadow",1],[4,"hellebore",3]],[[2,"solaris",1],[4,"hellebore",2]],[[3,"aurora",1],[4,"aconite",1]]],"hivefleet":[[[1,"carnivore",1]],[[1,"prowler",1],[4,"duct5",1]],[[1,"prowler",1],[4,"vdrone",2]],[[1,"guardian",1],[4,"vdrone",3]],[[2,"carnivore",1],[4,"edrone",9]],[[2,"guardian",1],[4,"vdrone",1]],[[3,"prowler",1],[4,"duct5",1]]],"kororvesh":[[[1,"trader62",1],[3,"defender62",1]],[[1,"trader62",1],[3,"messenger4",1]],[[3,"warden5",1],[4,"defender62",3]]],"renegades":[[[0,"hecate",1]],[[1,"carnage",1]],[[0,"nephilim",1],[3,"smstrike",1]],[[0,"executor",1],[2,"devastation",1]],[[0,"executor",1],[5,"infidel",2]],[[0,"hecate",1],[1,"carnage",1]],[[0,"hades",1],[5,"idolator",2]],[[0,"carnage",1],[4,"murder",1]],[[0,"inferno",1],[4,"murder",1]],[[1,"devastation",1],[5,"iconoclast",1]],[[1,"murder",1],[5,"idolator",1]],[[1,"murder",1],[5,"havoc",2]],[[2,"devastation",1],[3,"smstrike",1]],[[2,"carnage",1],[5,"iconoclast",1]],[[2,"inferno",1],[5,"iconoclast",1]],[[2,"slaughter",1],[4,"fanatic",1]],[[2,"slaughter",1],[4,"schismatic",1]],[[2,"slaughter",1],[5,"infidel",1]],[[2,"smstrike",1],[4,"smstrike",1]],[[3,"smstrike",1],[5,"infidel",2]]],"kabal5":[[[1,"flayed5",1]],[[1,"claw5",1]],[[2,"spike5",1]],[[2,"spike5",2]],[[2,"spike5",3]],[[3,"blade5",1]],[[3,"blade5",2]],[[3,"blade5",3]],[[3,"blade5",4]],[[3,"thorn5",1]],[[3,"thorn5",2]],[[3,"thorn5",3]],[[3,"thorn5",4]],[[3,"shade5",1]],[[3,"shade5",2]],[[3,"shade5",3]],[[3,"shade5",4]],[[0,"bleak5",1],[2,"hook5",1]],[[0,"bleak5",1],[2,"blade5",1]],[[0,"bleak5",1],[2,"thorn5",1]],[[0,"bleak5",1],[2,"shade5",1]],[[0,"flayed5",1],[2,"hook5",1]],[[0,"flayed5",1],[2,"blade5",1]],[[0,"flayed5",1],[2,"thorn5",1]],[[0,"flayed5",1],[2,"shade5",1]],[[0,"claw5",1],[2,"hook5",1]],[[0,"claw5",1],[2,"blade5",1]],[[0,"claw5",1],[2,"thorn5",1]],[[0,"claw5",1],[2,"shade5",1]],[[1,"fiend5",1],[3,"fang5",1]],[[1,"fiend5",1],[3,"spike5",1]],[[1,"burn5",1],[2,"hook5",3]]],"dynasty":[{"units":[{"ships":["scythe"]},{"ships":["scythe"]},{"ships":["jackal","jackal"]},{"ships":["jackal","jackal","jackal"]}],"rank":2,"adm":{"u":0,"s":0}},{"units":[{"ships":["scythe"]},{"ships":["scythe"]},{"ships":["jackal","jackal","jackal"]},{"ships":["dirge","dirge","dirge"]}],"rank":2,"adm":{"u":0,"s":0}}],"merchantfleet":[[[2,"protector",1]],[[2,"trader62",1],[3,"bast499",1]],[[2,"trader62",1],[4,"defender62",3]],[[2,"protector",1],[3,"protector",1]]],"craftworld":[{"units":[{"ships":["dragon4"],"up":["cwB"]},{"ships":["wraith4"],"up":["cwB"]},{"ships":["wraith4"],"up":["cwL"]},{"ships":["hunt4","hunt4"]},{"ships":["hunt4","hunt4"]},{"ships":["hunt4","hunt4"]}],"rank":2,"adm":{"u":0,"s":0}},{"units":[{"ships":["dragon4"],"up":["cwB"]},{"ships":["wraith4"],"up":["cwL"]},{"ships":["hunt4","hunt4"]},{"ships":["hunt4","hunt4"]},{"ships":["hunt4","hunt4","hunt4","hunt4","hunt4","hunt4"]}],"rank":2,"adm":{"u":0,"s":0}},{"units":[{"ships":["dragon4"],"up":["cwB"]},{"ships":["wraith4"],"up":["cwL","cwB"]},{"ships":["wraith4"],"up":["cwB"]},{"ships":["dragon4"]}],"rank":2,"adm":{"u":0,"s":0}},{"units":[{"ships":["dragon4"],"up":["cwB"]},{"ships":["hunt4","hunt4"]},{"ships":["hunt4","hunt4","hunt4","hunt4","hunt4","hunt4"]},{"ships":["hunt4","hunt4","hunt4","hunt4","hunt4","hunt4"]}],"rank":2,"adm":{"u":0,"s":0}}],"vanguard4":[{"units":[{"ships":["prowler"]},{"ships":["prowler"]},{"ships":["prowler"]},{"ships":["prowler"]},{"ships":["prowler"]},{"ships":["prowler"]},{"ships":["vdrone","vdrone","vdrone","vdrone","vdrone","vdrone","vdrone","vdrone","vdrone","vdrone","vdrone"]}],"rank":0,"adm":{"u":0,"s":0}}],"gestating":[[[4,"guardian",1],[6,"vdrone",1]],[[5,"prowler",1],[6,"vdrone",2]]]}
const variants1292=[[[{"ships":["mars"],"up":[]},{"ships":["gothic"],"up":[]},{"ships":["tyrant"],"up":["longT"]},{"ships":["dauntless"],"up":["dauntFish"]},{"ships":["cobra","cobra","cobra","cobra"],"up":[]},{"ships":["firestorm","firestorm"],"up":[]}]],[[{"ships":["victory"],"up":[]},{"ships":["tyrant"],"up":["novaSwap","longT"]},{"ships":["endeavour"],"up":[]},{"ships":["dauntless"],"up":[]},{"ships":["sword","sword","sword"],"up":[]}],[{"ships":["victory"],"up":[]},{"ships":["tyrant"],"up":["novaSwap","longT"]},{"ships":["endurance"],"up":[]},{"ships":["dauntless"],"up":[]},{"ships":["sword","sword","sword"],"up":[]}],[{"ships":["victory"],"up":[]},{"ships":["tyrant"],"up":["novaSwap","longT"]},{"ships":["dauntless"],"up":[]},{"ships":["dauntless"],"up":[]},{"ships":["firestorm","firestorm","firestorm"],"up":[]}],[{"ships":["victory"],"up":[]},{"ships":["tyrant"],"up":["novaSwap","longT"]},{"ships":["endeavour"],"up":[]},{"ships":["endeavour"],"up":[]},{"ships":["sword","sword","sword"],"up":[]}],[{"ships":["victory"],"up":[]},{"ships":["tyrant"],"up":["novaSwap","longT"]},{"ships":["endeavour"],"up":[]},{"ships":["endurance"],"up":[]},{"ships":["sword","sword","sword"],"up":[]}]],[[{"ships":["styx"],"up":[]},{"ships":["carnage"],"up":[]},{"ships":["devastation"],"up":[]},{"ships":["murder"],"up":[]},{"ships":["iconoclast","iconoclast","iconoclast","iconoclast"],"up":[]}],[{"ships":["styx"],"up":[]},{"ships":["carnage"],"up":[]},{"ships":["inferno"],"up":[]},{"ships":["carnage"],"up":[]},{"ships":["iconoclast","iconoclast","iconoclast","iconoclast"],"up":[]}],[{"ships":["styx"],"up":[]},{"ships":["carnage"],"up":[]},{"ships":["inferno"],"up":[]},{"ships":["inferno"],"up":[]},{"ships":["iconoclast","iconoclast","iconoclast","iconoclast"],"up":[]}],[{"ships":["styx"],"up":[]},{"ships":["inferno"],"up":[]},{"ships":["inferno"],"up":[]},{"ships":["inferno"],"up":[]},{"ships":["iconoclast","iconoclast","iconoclast","iconoclast"],"up":[]}]],[[{"ships":["smstrike"],"up":["secondShield"]},{"ships":["smstrike"],"up":["secondShield"]},{"ships":["smstrike"],"up":["secondShield"]},{"ships":["smstrike"],"up":["secondShield","wingDeck"]},{"ships":["nova","nova"],"up":[]},{"ships":["nova","nova","nova"],"up":[]}],[{"ships":["smstrike"],"up":["secondShield"]},{"ships":["smstrike"],"up":["secondShield"]},{"ships":["smstrike"],"up":["secondShield"]},{"ships":["nova","nova","nova"],"up":[]},{"ships":["nova","nova","nova","nova","nova","nova"],"up":[]}]],[[{"ships":["eclipse"],"up":[]},{"ships":["hemlock","hemlock","hemlock","hemlock","hemlock"],"up":[]},{"ships":["hemlock","hemlock","hemlock","hemlock"],"up":[]},{"ships":["aconite","aconite","aconite","aconite"],"up":[]}],[{"ships":["eclipse"],"up":[]},{"ships":["nightshade","nightshade","nightshade"],"up":[]},{"ships":["nightshade","nightshade","nightshade","nightshade","nightshade","nightshade"],"up":[]},{"ships":["aconite","aconite","aconite","aconite"],"up":[]}],[{"ships":["eclipse"],"up":[]},{"ships":["nightshade","nightshade","nightshade"],"up":[]},{"ships":["hemlock","hemlock","hemlock","hemlock","hemlock","hemlock"],"up":[]},{"ships":["aconite","aconite","aconite","aconite"],"up":[]}],[{"ships":["eclipse"],"up":[]},{"ships":["nightshade","nightshade","nightshade"],"up":[]},{"ships":["aconite","aconite","aconite","aconite","aconite"],"up":[]},{"ships":["aconite","aconite","aconite","aconite"],"up":[]}],[{"ships":["eclipse"],"up":[]},{"ships":["nightshade","nightshade","nightshade"],"up":[]},{"ships":["hellebore","hellebore","hellebore","hellebore"],"up":[]},{"ships":["aconite","aconite","aconite","aconite"],"up":[]}]],[[{"ships":["vdrone","vdrone","vdrone","vdrone","vdrone","vdrone","vdrone","vdrone","vdrone","vdrone","vdrone"],"up":[]},{"ships":["prowler","prowler","prowler"],"up":[]},{"ships":["prowler","prowler","prowler"],"up":["vents4"]}]]]
swaps1285.greentide.push({units:['slamblasta','killkroozer','killkroozer','killkroozer','onslaught','brute'].map((cls,i)=>({ships:Array(i>=4?4:1).fill(cls)}))})
function refit1285(team,id,index){const b=roster(team,id);if(!index)return b;if(id>=30){const units=variants1292[id-30]?.[index-1];return units?{...b,units:JSON.parse(JSON.stringify(units)),change1285:index}:null}const changes=swaps1285[b.list]?.[index-1];if(!changes)return null;if(changes.units)return {...b,...JSON.parse(JSON.stringify(changes)),change1285:index};for(const [j,c,n] of changes)b.units[j].ships.fill(c,0,n);b.change1285=index;return b}
function clashHull1271(list){if(starters1284[list])return options.find(o=>o[1]===list)[6];if(list==='crusade')return ['smstrike'];return ['incursion','crusade13'].includes(list)?['carnage','murder','slaughter']:['lunar','gothic','tyrant']}
function clashFleet1271(id,team=0,n=size1278(current1278())){const list=options[id-1][1],pool=clashHull1271(list);return {team,list,cmd:false,adm:null,rank:0,units:[0,1,2,0].slice(0,n).map(i=>({ships:[pool[i%pool.length]],up:[]}))}}
// Append-only shared preset IDs. Explicit rosters, never use slot-dependent client saves.
const named1291=[{"title": "Port Maw Garrison", "b": {"units": [{"ships": ["mars"], "up": []}, {"ships": ["lunar"], "up": []}, {"ships": ["tyrant"], "up": ["longT"]}, {"ships": ["dauntless"], "up": ["dauntFish"]}, {"ships": ["cobra", "cobra", "cobra", "cobra"], "up": []}, {"ships": ["firestorm", "firestorm"], "up": []}], "rank": 2, "team": 0, "list": "gothic", "owner": 1, "cmd": true, "adm": {"u": 0, "s": 0}}, "pts": 1000}, {"title": "Victory’s Honour", "b": {"units": [{"ships": ["victory"], "up": []}, {"ships": ["tyrant"], "up": ["novaSwap", "longT"]}, {"ships": ["dauntless"], "up": []}, {"ships": ["dauntless"], "up": []}, {"ships": ["sword", "sword", "sword"], "up": []}], "rank": 4, "team": 0, "list": "bakka", "owner": 1, "cmd": true, "adm": {"u": 0, "s": 0}}, "pts": 1000}, {"title": "The Styx Coven", "b": {"units": [{"ships": ["styx"], "up": []}, {"ships": ["devastation"], "up": []}, {"ships": ["inferno"], "up": []}, {"ships": ["murder"], "up": []}, {"ships": ["iconoclast", "iconoclast", "iconoclast", "iconoclast"], "up": []}], "rank": 3, "team": 0, "list": "crusade13", "owner": 1, "cmd": true, "adm": {"u": 0, "s": 0}}, "pts": 1000}, {"title": "Wings of Fury", "b": {"units": [{"ships": ["smstrike"], "up": ["secondShield"]}, {"ships": ["smstrike"], "up": ["secondShield"]}, {"ships": ["smstrike"], "up": ["secondShield"]}, {"ships": ["smstrike"], "up": ["secondShield", "wingDeck"]}, {"ships": ["smstrike"], "up": ["secondShield", "wingDeck"]}, {"ships": ["nova"], "up": []}], "rank": 2, "team": 0, "list": "crusade", "owner": 1, "cmd": true, "adm": {"u": 0, "s": 0}, "command45": true, "wings": true}, "pts": 1000}, {"title": "Eclipse of the Stars", "b": {"team": 0, "list": "corsair", "owner": true, "cmd": true, "adm": {"u": 0, "s": 0}, "units": [{"ships": ["eclipse"], "up": []}, {"ships": ["nightshade", "nightshade", "nightshade", "nightshade", "nightshade"], "up": []}, {"ships": ["hemlock", "hemlock", "hemlock", "hemlock"], "up": []}, {"ships": ["aconite", "aconite", "aconite", "aconite"], "up": []}]}, "pts": 1000}, {"title": "The Prowling Shadow", "b": {"units": [{"ships": ["prowler", "prowler", "prowler"], "up": []}, {"ships": ["prowler", "prowler", "prowler"], "up": []}, {"ships": ["prowler", "prowler", "prowler"], "up": ["vents4"]}], "rank": 0, "team": 0, "list": "vanguard4", "owner": 1, "cmd": false, "adm": null}, "pts": 1000}]
for(const r of named1291)options.push([options.find(o=>o[1]===r.b.list)[0],r.b.list,'','',r.title,null,[]])
function same1291(b,p){return !!p&&b.list===p.list&&JSON.stringify(b.units)===JSON.stringify(p.units)&&!!b.cmd===!!p.cmd&&(b.rank||0)===(p.rank||0)&&JSON.stringify(b.adm)===JSON.stringify(p.adm)&&!b.inq&&!b.pack&&!b.wings}
function id1291(b){const i=named1291.findIndex(r=>same1291(b,r.b));return i<0?0:30+i}
function roster(team,id){
 if(id>=30)return {...JSON.parse(JSON.stringify(named1291[id-30].b)),team}
 const [,list,caps,esc,,fits]=options[id-1]
 if(starters1284[list])return {...JSON.parse(JSON.stringify(starters1284[list])),team}
 const units=caps.split(' ').map((c,i)=>({ships:[c],up:fits?.includes(i)?['mineSwap']:[]}))
 if(esc)units.push({ships:esc.split(' ')})
 return {team,list,units,rank:id===3?1:0,cmd:true,adm:{u:0,s:0}}
}
const fleetNames1002={
 wolf509:['The Black Wake','Wolf-Pack Pirates'],gothic:['Task Force Agripinaa','Gothic Sector'],armageddon:['The Steel Vigil','Armageddon Sector'],bastion:['Wardens of the Gate','Bastion Fleets'],bakka:['The Bakka Shield','Bakka Sector'],
 explorator:['Quest for the Omnissiah','Mechanicus'],crusade:['Sons of the Void','Space Marines'],expedition:['The Gilded Warrant','Rogue Traders'],banisher:['The Final Sanction','Ordo Malleus'],banishergk:['The Silver Host','Grey Knights'],greentide:['The Green Tide','Orks'],harvest:['The Silent Harvest','Necrons'],corsair:['The Star Reavers','Eldar Corsairs'],hivefleet:['Hunger Beyond Stars','Tyranid Hive Fleet'],crusade13:['The Despoiler’s Host','13th Black Crusade'],kororvesh:['Guardians of the Sphere','Tau · Protector'],renegades:['The Oathbreakers','Chaos Renegades'],incursion:['Scourge of the Warp','Chaos Incursion'],kabal5:['Symphony of Torment','Dark Eldar Raiders'],dynasty:['The Shrouded Court','Necron Dynasty'],merchantfleet:['The Jade Caravan','Tau · Merchant'],craftworld:['The Wraith Host','Craftworld Eldar'],vanguard4:['Before the Swarm','Tyranid Vanguard'],gestating:['The Brood Awakens','Gestating Fleet']
}
function common1289(id){return id<=5||id===11||id>12&&id<30}
function fleetName(id){const row=options[id-1];return common1289(id)?fleetNames1002[row[1]]?.[0]||row[0]:row[4]}
// Unchanged presets (including old signals) leave fit empty. Custom: rank + 1,
// four capitals then either another or up to six escorts. IDs are append-only.
const hulls='- mars overlord dictator dominator gothic lunar tyrant dauntless endeavour firestorm sword cobra desolator repulsive styx hades acheron devastation carnage inferno murder slaughter fanatic schismatic heretic idolator infidel havoc iconoclast falchion smbarge smstrike vanguard gladius hunter nova mlunar mgothic mtyrant mendeavour mendurance mdefiant mdictator mretribution gkstrike terrorship killkroozer basha aurora solaris scylla prowler carnivore guardian protector emissary hero4 trader62 wraith4'.split(' ')
const navy='mars dictator gothic lunar tyrant firestorm sword',chaos='desolator repulsive styx hades acheron devastation carnage murder slaughter idolator infidel iconoclast'
const pools=Object.fromEntries(Object.entries({crusade:'smbarge smstrike vanguard gladius hunter nova',explorator:'mlunar mgothic mtyrant mendeavour mendurance mdefiant mdictator mretribution sword cobra firestorm falchion gladius hunter nova',gothic:navy+' overlord dominator dauntless cobra',armageddon:navy+' endeavour falchion',bastion:navy+' overlord dauntless endeavour cobra',incursion:chaos,crusade13:chaos+' inferno fanatic schismatic heretic havoc'}).map(([k,v])=>[k,v.split(' ')]))
const readFit=o=>Array.from({length:11},(_,i)=>o.fit[i])
const championList=b=>['incursion','crusade13'].includes(b.list)
const champCost=u=>u.up?.includes('champR263')?45:u.up?.includes('champ263')?30:0
const champion=u=>champCost(u)>0
function fitChampion(s,up,bag){
 const cost=champCost({up});if(!cost)return
 if(cost===45)s.shipRolls=bag?2:1
 if(s.ld<9)s.ld++
 s.points+=cost
}
function nextFit(u,can){
 const n=(champCost(u)===30?2:champion(u)?4:0)+Number(mines(u))
 const next=can?(n+1)%6:(n+2)%6&6
 return [...(next&1?['mineSwap']:[]),...(next>=4?['champR263']:next>=2?['champ263']:[])]
}
const mines=u=>!!u.up?.includes('mineSwap')
const fitPrice=(c,u)=>champCost(u)+(mines(u)?fee46(c,u.up,'mineSwap'):0)
function encode(B){
 const fit=Array(11).fill(0);fit[0]=1+B.rank // bits 2–6 identify non-reroll champions
 for(const [j,u] of B.units.entries())if(champCost(u)===30)fit[0]|=4<<j
 for(const [j,u] of B.units.entries())u.ships.forEach((c,i)=>fit[1+j+i]=hulls.indexOf(c)+(mines(u)?128:0)+(champion(u)?64:0))
 return fit
}
function unpack(h,o,team,resume=false){
 if(o.clash1271){if(!options[o.list-1]?.[6]?.length&&o.list!==11&&(o.list<1||o.list>5))return null;const n=size1278(o),b=clashFleet1271(o.list,team,n),fit=readFit(o);if(fit[0]!==1||fit.slice(n+1).some(Boolean))return null
 for(let j=0;j<n;j++){const c=hulls[fit[j+1]];if(!clashHull1271(b.list).includes(c)||h.points[c]>185)return null;b.units[j].ships=[c]}return b}
 const B=roster(team,o.list),fit=readFit(o)
 if(!fit[0])return fit.some(Boolean)?null:B
 if(o.list>12)return fit.slice(1).some(Boolean)?null:refit1285(team,o.list,fit[0])
 B.rank=(fit[0]&3)-1;if(B.rank<0)return null
 B.units=fit.slice(1,6).map((n,j)=>({ships:[hulls[n&63]],up:[...(n&128?['mineSwap']:[]),...(n&64?[fit[0]&(4<<j)?'champ263':'champR263']:[])]}))
 for(const n of fit.slice(6))if(n)B.units[4].ships.push(hulls[n])
 if(encode(B).some((n,i)=>n!==fit[i])||inspect(h,B,resume&&!!o.foe).error)return null
 return B
}
// Mirror Fleet muster only for this five-formation subset. Flag follows the
// highest base-cost capital (required for Chaos); conversions never change it.
function inspect(h,B,locked=false){
 if(starters1284[B.list])return {total:1000,error:''}
 const pts=h.points
 let total=50+25*B.rank,top=0
 const invalid={error:'Invalid formation'}
 if(B.rank>1||B.rank&&['crusade','explorator'].includes(B.list))return invalid
 for(const [j,u] of B.units.entries()){
  if(champion(u)&&((u.up||[]).filter(k=>k==='champ263'||k==='champR263').length!==1||!championList(B)||h.classes[u.ships[0]]?.escort))return invalid
  if(mines(u)&&allowed46(B.list,u,'mineSwap'))return invalid
  for(const c of u.ships){
   if(!pools[B.list].includes(c))return invalid
   const q=h.classes[c],escort=!!q.escort
   if(escort&&(j!==4||u.ships.length>6)||!escort&&u.ships.length!==1)return invalid
   if(!escort){
    const price1331=pts[c]+(championList(B)?fitPrice(c,u):0);if(price1331>top){top=price1331;B.adm.u=j}

   }
   total+=pts[c]+fitPrice(c,u)
  }
 }
 const error=champion(B.units[B.adm.u])?'Champion cannot lead flagship':!locked&&B.units.some(u=>u.ships.length===1&&h.classes[u.ships[0]].escort)?'Need 2–6 escorts':limit46(B)?'Max 2 swaps':(B.list==='crusade'?(B.units.filter(u=>u.ships[0]==='smbarge').length>1?'One battle barge maximum':''):h.quota(B))||(total>1000?`Remove ${total-1000} pts`:total<1000?`Add ${1000-total} pts for parity`:'')
 return {total,error}
}
let edit=null,wing=false
let title1304=null
const titleKey1305='battlefleet-current-title'
function titleMatch1305(o){return [o.salt,o.list,o.since,...Array.from(o.fit||[])].join(':')}
function remember1305(o,name){
 title1304={match:titleMatch1305(o),name:name||''}
 if(typeof storage!=='undefined')storage.write(titleKey1305,JSON.stringify(title1304)).catch(()=>{})
}
function localTitle1304(fallback){
 const o=seat?.online;if(!o||o.clash1271)return fallback
 const match=titleMatch1305(o)
 if(title1304?.match!==match){
  const pending={match};title1304=pending
  if(typeof storage!=='undefined')storage.read(titleKey1305).then(data=>{
   if(!data||title1304!==pending)return
   const saved=JSON.parse(new TextDecoder().decode(data))
   if(saved.match===match&&typeof saved.name==='string')pending.name=saved.name
  }).catch(()=>{})
 }
 return title1304.name||fallback
}
let naming1288=null
function start1288(kind,b,target=null,separate=false){if(!separate&&!target&&draft1293?.name&&draft1293.kind===kind&&draft1293.key===b.copy1293){const i=shelf109[kind].findIndex(v=>(v.B||v).copy1293===draft1293.key);if(i>=0)target=[kind,i]}naming1288={kind,b:separate?clone109(b):b,target,separate,value:separate?'':b.fleetTitle1002||'',lower:false}}
async function commit1288(r){if(writing109||!loaded109)return
 const name=r.value.trim();if(!name)return
 if(!r.separate&&!r.target&&draft1293?.active&&draft1293.kind===r.kind&&draft1293.key===r.b.copy1293){const i=shelf109[r.kind].findIndex(v=>(v.B||v).copy1293===draft1293.key);if(i>=0)r.target=[r.kind,i]}
 const copy=clone109(r.b);copy.fleetTitle1002=name;if(!r.target)copy.copy1293='named:'+Date.now()+':'+time.now+':'+shelf109[r.kind].length;
 const before=shelf109
 if(r.target){writing109=true;try{const [k,i]=r.target,next=clone109(before);if(k==='duels')next[k][i].B=copy;else next[k][i]=copy;await storage.write(key109,JSON.stringify(next));shelf109=next}catch{}finally{writing109=false}}
 else await save109(r.kind,r.kind==='duels'?{id:card187?.duel||edit.id,B:copy}:copy)
 if(before===shelf109){r.failed=true;return}
 // Name & Save on a pristine starter begins editing the named copy.
 if(!r.separate&&!r.target&&draft1293?.kind===r.kind&&(draft1293.source===r.b||edit?.B===r.b)){
  r.b.copy1293=copy.copy1293
  Object.assign(draft1293,{source:r.b,key:copy.copy1293,name,active:true,dirty:false,failed:false,sig:identity1293(r.b)})
 }
 if(r.target&&copy.copy1293&&copy.copy1293===draft1293?.key){draft1293.name=name;draft1293.source.fleetTitle1002=name;if(edit?.B?.copy1293===copy.copy1293)edit.B.fleetTitle1002=name}
 r.b.fleetTitle1002=name;if(r.target&&card187)card187.name=name
 if(naming1288===r){if(r.separate)card187=null;naming1288=null;notice109='Saved · '+name;custom109=true;at109=0}}
function name1288(pos){const r=naming1288
 box('nameHeader',r.target?'RENAME FLEET':'NAME YOUR FLEET · SAVE COPY',pos(0))
 box('nameValue',r.value+'│',pos(1),false,ice)
 const [sx,sy,sw,sh]=canvas.safeArea,w=Math.min(sw-16,540),step=Math.min(54,(sh-12)/9),top=sy+(sh-step*9)/2
 for(const [j,line] of ['1234567890','QWERTYUIOP','ASDFGHJKL',"ZXCVBNM-'."].entries())for(const [i,key] of [...line].entries()){
 const ch=r.lower?key.toLowerCase():key
 if(box('nkey'+key,ch,`left:${sx+(sw-w)/2+(i+(10-line.length)/2)*w/10}px;top:${top+(2+j)*step}px;width:${w/10-2}px;height:${step-3}px;padding:3px 0;`,true,ice)&&!writing109&&r.value.length<24)r.value+=ch}
 for(const [i,l] of ['Aa','Space','⌫','Clear'].entries())if(box('nact'+i,l,`left:${sx+(sw-w)/2+i*w/4}px;top:${top+6*step}px;width:${w/4-2}px;height:${step-3}px;padding:3px 0;`,true)&&!writing109){if(!i)r.lower=!r.lower;if(i===1&&r.value&&!r.value.endsWith(' ')&&r.value.length<24)r.value+=' ';if(i===2)r.value=r.value.slice(0,-1);if(i===3)r.value=''}
 if(box('ncancel','Cancel',pos(7,1),true)&&!writing109)naming1288=null
 if(box('nconfirm',writing109?'Saving…':r.failed?'Retry save':r.target?'Rename':'Save copy',pos(7,2),true,r.value.trim()?gold:ice)&&!writing109)commit1288(r)
 return true}
function replace1300(next){
 const old=edit.B
 if(old.fleetTitle1002)next.fleetTitle1002=old.fleetTitle1002
 if(old.copy1293)next.copy1293=old.copy1293
 edit.B=next
}
function dockyard(h,pos){
 if(naming1288){name1288(pos);return null}
 const {id,B}=edit,optionsHere=pools[B.list]||[],caps=optionsHere.filter(c=>!h.classes[c].escort),esc=optionsHere.filter(c=>h.classes[c].escort)
 const clash=!!edit.clash1271
 if(id>12&&!clash){
 const moves=id>=30?variants1292[id-30]:swaps1285[B.list],current=B.change1285||0
 const title=c=>h.classes[c].title||c
 if(edit.changing1285){const pg=edit.pg||0,pages=Math.ceil(moves.length/5)
 box('changeHead','CHANGES FROM YOUR FLEET · 1,000 pts',pos(0))
 for(const [i,ms] of moves.slice(pg*5,pg*5+5).entries()){
 const next=refit1285(0,id,pg*5+i+1),delta=new Map()
 for(const f of [B,next])for(const u of f.units)for(const c of u.ships)delta.set(c,(delta.get(c)||0)+(f===B?-1:1))
 const changes=[...delta].filter(([,n])=>n).sort((a,b)=>a[1]-b[1]).map(([c,n])=>(n>0?'+':'−')+Math.abs(n)+' '+title(c))
 if(next.rank!==B.rank)changes.push('Command '+(next.rank+1))
 const label=changes.join(' · ')||'✓ Current fleet'
 if(box('swap1285'+i,label,pos(i+1),true,current===pg*5+i+1?gold:ice)){replace1300(refit1285(0,id,pg*5+i+1));edit.changing1285=false;return null}}
 if(pages>1){if(box('p1285','◂ Prev',pos(6,1),true))edit.pg=(pg+pages-1)%pages;if(box('n1285','Next '+(pg+1)+' / '+pages,pos(6,2),true))edit.pg=(pg+1)%pages}
 if(box('cancel','◂ BACK',pos(7,1),true))edit.changing1285=false
 if(box('default1285','Reset starter',pos(7,2),true)){replace1300(roster(0,id));edit.changing1285=false}return null}
 box('sum',(B.fleetTitle1002||fleetName(id))+' · 1,000 pts',pos(0))
 const counts=new Map();for(const u of B.units)for(const c of u.ships)counts.set(c,(counts.get(c)||0)+1)
 const names=[...counts].map(([c,n])=>n+' × '+title(c))
 for(let i=0;i<4;i++)if(names[2*i])box('preset1284'+i,names.slice(i*2,i*2+2).join(' · '),pos(i+1))
 box('shared1284','Shared rules · no solo abilities or upgrades',pos(5))
 if(!moves.length)box('fixed1291','Fixed lineup',pos(6,1))
 if(moves.length&&box('change1285','Change ships · '+(current?'Swap '+current:'Starter'),pos(6,1),true,ice))edit.changing1285=true
 const saved1287=shelf109.duels.some(item=>item.id===id&&(item.B.change1285||0)===current&&JSON.stringify(item.B.units)===JSON.stringify(B.units))
 if(box('stash1287',draft1293?.active?'Rename copy':saved1287?'Save copy':'Name & save',pos(6,2),true,ice)&&!writing109&&loaded109)start1288('duels',B)
 if(box('cancel',logbook().route===4?'◂ EDITOR':'◂ FLEETS',pos(7,1),true)){edit=null;if(logbook().route===4){logbook().route=0;selecting=false;page109='editor'}return null}
 if(logbook().route!==4&&box('go1284',role109===1?'OPEN LOBBY':'JOIN DUEL',pos(7,2),true,ice)){edit=null;const fit=Array(11).fill(0);fit[0]=current;return {list:id,fit}}return null}
 if(edit.picker){const {j,i}=edit.picker,choices=clash?clashHull1271(B.list):i!=null?esc:[...caps,...(j===4?['escorts']:[])],pages=Math.ceil(choices.length/5),pg=edit.pg||0
 box('pickh1271','Replace '+B.units[j].ships[i??0]+' · '+(pg+1)+' / '+pages,pos(0))
 for(const [k,c] of choices.slice(pg*5,pg*5+5).entries())if(box('pickhull1271'+k,c==='escorts'?'Escort squadron':c.toUpperCase()+' · '+h.points[c]+' pts',pos(k+1),true,ice)){if(i!=null)B.units[j].ships[i]=c;else B.units[j]={ships:c==='escorts'?[esc[0],esc[0]]:[c],up:[]};edit.picker=null;return null}
 if(pages>1){if(box('prevHull','◂ PREV',pos(6,1),true))edit.pg=(pg+pages-1)%pages;if(box('nextHull','NEXT ▸',pos(6,2),true))edit.pg=(pg+1)%pages}
 if(box('cancel','◂ BACK',pos(7),true))edit.picker=null;return null}
 if(clash){const total=B.units.reduce((n,u)=>n+h.points[u.ships[0]],0)
 box('sum','Cruiser Clash · '+total+' / '+185*B.units.length+' pts',pos(0));box('clashhint',B.units.length+' ships · 185 each max · no commander',pos(1))
 B.units.forEach((u,j)=>{const c=u.ships[0];if(box('clashship'+j,(j+1)+' · '+c.toUpperCase()+' · '+h.points[c]+' ▾',pos(2+j),true,ice)){edit.picker={j};edit.pg=0}})
 if(box('clashback','◂ FLEETS',pos(7,1),true))edit=null
 if(box('clashgo',role109===1?'OPEN LOBBY':'JOIN DUEL',pos(7,2),true,ice)&&edit){edit=null;return {list:id,fit:encode(B)}}return null}
 const {total,error}=inspect(h,B),last=B.units[4],squad=h.classes[last.ships[0]].escort,unit=c=>({ships:[c],up:[]})
 const tap=(key,label,i,col=ice,tab=0)=>box('yard'+key,label,pos(i,tab),true,col)
 const cycle=(arr,c)=>arr[(arr.indexOf(c)+1)%arr.length]
 const fmt=c=>c[0].toUpperCase()+c.slice(1)+'  ·  '+h.points[c]
 box('sum',`${B.fleetTitle1002||fleetName(id)}   /   ${total} pts   ·   ${wing?'Escorts':error||'Ready'}`,pos(0,wing||edit.copy196!=null?0:1)+'font-size:11px;white-space:normal;',false,error?'#ffad97':gold)
 if(edit.copy196!=null){
  const from=edit.copy196,source=B.units[from];
  box('copyhead196',source?'Copy '+fmt(source.ships[0])+' · replace which ship?':'Copy from which ship?',pos(1));
  B.units.forEach((u,j)=>{
   if(j===from||j===4&&squad)return;
   if(tap('copy196'+j,(j+1)+' · '+fmt(u.ships[0])+(champion(u)?' · Champ '+champCost(u):mines(u)?' · mines':''),2+j)){
    if(!source)edit.copy196=j;
    else{B.units[j]={ships:source.ships.slice(),up:[...(source.up||[])]};delete edit.copy196}
   }
  });
  if(tap('cancel196','Cancel',7))delete edit.copy196;
  return null
 }
 if(wing){
  for(let i=0;i<last.ships.length;i++){
   const c=last.ships[i]
   if(tap('e'+i,fmt(c)+' ↻',1+i,ice,1)){edit.picker={j:4,i};edit.pg=0}
   if(last.ships.length>2&&tap('rm'+i,'Remove',1+i,'#ffad97',2)){last.ships.splice(i,1);return null}
  }
  if(last.ships.length<6&&tap('add','+ Escort',last.ships.length+1))last.ships.push(esc[0])
  if(tap('done','◂ FORMATIONS',7,gold))wing=false
 }else{
  if(['crusade','explorator'].includes(B.list))box('fixed1279',B.list==='crusade'?'★ Master · Ld10 / 50':'★ Archmagos · Ld9 / 50',pos(1,1))
  else if(tap('rank','★ Flag · '+(B.rank?'Ld9 / 75':'Ld8 / 50')+' ↻',1,gold,1))B.rank^=1
  if(tap('reset','Reset preset',1,ice,2))replace1300(roster(0,id))
  if(tap('copyShip196','Copy ship',0,gold,2))edit.copy196=-1
  B.units.forEach((u,j)=>{
   const c=u.ships[0],isWing=j===4&&squad,can=!allowed46(B.list,u,'mineSwap'),fit=mines(u),officer=championList(B)&&!isWing&&(B.adm.u!==j||champion(u)),has=champion(u)
   const text=isWing?`${u.ships.length} escorts · ${u.ships.reduce((a,c)=>a+h.points[c],0)}`:(B.adm.u===j?'★ ':'')+fmt(c)
   if(tap('h'+j,text+' ↻',2+j,ice,officer||can||isWing?1:0)){
    edit.picker={j};edit.pg=0
   }
   if(officer){
    const label=has?(fit?'Mines + ':'')+(champCost(u)===45?'Champ + RR':'Champ')+' · '+fitPrice(c,u):fit?'Mines +'+fitPrice(c,u):can?'Mines / Champ':'+ Champion 30'
    if(tap('fit'+j,label+' ↻',2+j,has||fit?gold:ice,2))u.up=nextFit(u,can)
   }else if(can&&tap('fit'+j,(fit?'✦ Mines +':'Bays → mines +')+fee46(c,[],'mineSwap'),2+j,fit?gold:ice,2))u.up=fit?[]:['mineSwap']
   if(isWing&&tap('esc','Edit escorts',6,gold,2))wing=true
  })
  if(tap('leave','◂ LISTS',7,gold,1))edit=null
  if(logbook().route===4){if(tap('save109',error?'Need legal 1,000':draft1293?.active?'RENAME COPY':'SAVE NEW',7,gold,2)&&!error){start1288('duels',B)}return null}
  if(tap('join',error?'Need legal 1,000':role109===1?'OPEN LOBBY  ▸':'JOIN DUEL  ▸',7,error?'#968999':ice,2)&&!error&&edit&& !inspect(h,B).error){
   edit=null
   const fit=encode(B)
   return {list:id,fit:encode(roster(0,id)).every((n,i)=>n===fit[i])?Array(11).fill(0):fit}
  }
 }
 return null
}
const modes391=['Simultaneous','Dice Bag','Initiative','Adjusted Dice Bag','Alternating orders','Standard']
let rule391=5,sort391=0,page391=0,host391=null,confirm391=false
let picker1273='',page1273=0,query1274='',draft1274='',partyPage1274=0
function compatible1273(q,format){return format<20&&!!q?.length&&q.length<=96&&(q[0].scenario1254||'fleet')===(format===3?'domination':format===2||format>=4?'clash':'fleet')}
function reject1273(h,b,id,clash,duel){
 if(!id||options[id-1]?.[1]!==b.list)return 'List not supported in duels'
 if(!clash&&!duel&&h.buildPts){const pts=h.buildPts(b);if(Number.isFinite(pts)&&pts!==1000)return pts+' pts · '+Math.abs(pts-1000)+(pts>1000?' over':' short of')+' 1,000'}
 if(id>=30&&!clash){const expected=refit1285(0,id,b.change1285);return expected&&same1291(b,expected)&&h.buildPts(b)===1000?'':'Choose a matching duel starter or ship swap'}
 if(id>12&&!clash)return JSON.stringify(b.units)===JSON.stringify(refit1285(0,id,b.change1285)?.units)&&b.rank===refit1285(0,id,b.change1285)?.rank&&b.cmd===starters1284[b.list].cmd&&h.buildPts(b)===1000?'':'Requires duel starter or ship swap'
 if(b.inq||b.cadia393||b.units.some(u=>u.tk||u.up?.some(k=>clash||k!=='mineSwap'&&k!=='champR263'&&k!=='champ263')))return 'Unsupported upgrade or variant'
 if(clash){if(id>5&&id!==11&&!options[id-1][6]?.length)return 'Not a Clash list';if(b.cmd)return 'Clash has no commander';if(b.units.length!==size1278(current1278())||b.units.some(u=>u.ships.length!==1||!clashHull1271(b.list).includes(u.ships[0])))return 'Eligible cruisers required: '+size1278(current1278());return ''}
 if(b.pack||b.wings)return 'Unsupported command upgrade'
 if(!b.cmd||!b.adm)return 'Flagship required'
 if(b.units.length!==5||b.units.some(u=>!u.ships.length))return 'Need five formations'
 if(b.units.some(u=>u.ships.some(c=>!pools[b.list].includes(c))))return 'Unsupported hull'
 const flag=b.adm.u,res=inspect(h,b);if(res.error)return res.error
 if(!duel&&flag!==b.adm.u)return 'Flag must lead highest cost hull'
 if(!duel&&h.buildPts(b)!==1000)return 'Need 1,000 pts in fleet editor'
 return ''
}
let poolCache1278=null
let customs1398=true,defaults1398=true,scope1398=null
// 0 preserves legacy books; 100 means no turn limit.
let untimed=false,pick1407=0
function default1407(o){return by1399.get(o.variant1278)?.turns||(o.clash1271?8:o.short1270?4:o.rules391&&o.rules391<5?5:10)}
function limit1407(o){return o.limit1407===100?Infinity:o.limit1407||by1399.get(o.variant1278)?.turns||(o.clash1271?8:o.short1270?4:10)}
function same1407(a,b){return !!b&&!!a.untimed===!!b.untimed&&limit1407(a)===limit1407(b)}
const label1407=n=>isFinite(n)?n+(n===1?' TURN':' TURNS'):'NO LIMIT'
// First ten rounds retain the original wire layout. Append one contiguous extension per captain.
const stride1407={orders:[10,0],air276:[75,10],split1312:[30,85],more1313:[90,115],sweep208:[7,205]}
let pending1407=null
function slot1407(f,i){const [n,k]=stride1407[f];return (Math.floor(i/n)-10)*212+k+i%n}
function get1407(o,f,i){const k=slot1407(f,i);return k<0?o[f]?.[i]:o.extra1407?.[k]||0}
function put1407(o,f,i,v){const k=slot1407(f,i);if(k<0){o[f][i]=v;return}
 if(!pending1407||pending1407.salt!==o.salt)pending1407={salt:o.salt,data:Array.from(o.extra1407||[])}
 const a=pending1407.data;while(a.length<=k)a.push(0);a[k]=v}
let format1270=-1,list1270='',filter1270=false
const isClash1278=()=>format1270===2||format1270>=4&&format1270<=6,variant1278=()=>format1270>=20?format1270:format1270===7?6:format1270===3?5:format1270>=4?format1270-3:0
const size1278=o=>o.variant1278>=1&&o.variant1278<=3?o.variant1278:4
const cap1278=o=>o.clash1271?185*size1278(o):1000
const current1278=()=>({rules391:rule391,limit1407:pick1407,clash1271:isClash1278(),variant1278:variant1278(),short1270:format1270===1})
let deck1399=[],by1399=new Map(),build1399,source1399=0,type1399=0,page1399=0,query1399='',family1399=0
function sync1399(h,build){if(h.sheets1399&&build1399!==build){build1399=build;deck1399=h.sheets1399(build);by1399=new Map(deck1399.map(c=>[c.id,c]))}}
let popup1406=-1,detail1406=0
function browse1399(pos,gap){
 const labels=[['TYPE · ALL','SYMMETRIC','ASYMMETRIC'],['ALL SOURCES','XR RULEBOOK','XR · TOURNEY','XR · HISTORICAL','LOCAL',...(build1399?['FAN']:[])],['OBJECTIVE','PITCHED BATTLE','AMBUSH','BREAKTHROUGH','CONVOY','FIXED TARGET','PLANETARY','HUNT / RECON','REARGUARD','SPECIAL'],['CONDITIONS','STANDARD','HAZARDS','REINFORCEMENTS','MULTI-SIDE','SMALL / FIXED','CAMPAIGN']],picked=[type1399,source1399,family1399,detail1406]
 const q=query1399.trim().toLowerCase(),matching=(v)=>deck1399.filter(c=>(!v[1]||v[1]===c.source||v[1]===1&&c.source<4)&&(!v[0]||v[0]===c.type)&&(!v[2]||c.family===v[2])&&(!v[3]||c.detail===v[3])&&(!q||[c.name,c.book,c.n?'#'+c.n:'',c.k].join(' ').toLowerCase().includes(q)))
 if(popup1406>=0){const a=popup1406
 box('veil1406','', 'inset:0;',false,gold,'background:#080610c9;pointer-events:auto;z-index:23;')
 box('head1406',['TYPE','SOURCE','OBJECTIVE','CONDITIONS'][a],pos(1),false,gold,'z-index:24;')
 for(const [i,t] of labels[a].entries()){const v=picked.slice();v[a]=i;if(box('option1406'+i,(picked[a]===i?'✓ ':'')+t+' · '+matching(v).length,pos(2+(i>>1),1+i%2),true,picked[a]===i?gold:ice,'z-index:25;')){[type1399,source1399,family1399,detail1406]=v;popup1406=-1;page1399=0;return}}
 if(box('close1406','Close',pos(7),true,gold,'z-index:25;')||key1276?.('menu'))popup1406=-1
 return}
 let input=ui.find1399;if(!input)input=ui.find1399=spawn({style:hide,textInput:{},text:query1399});drawn.add('find1399');const style=`position:absolute;z-index:22;${pos(0,2)}height:${gap-5}px;background:#0e0c18;color:#ffdf9b;border:1px solid #ab8050;font:14px Georgia;padding:5px;`;if(input.style!==style)input.style=style
 if(input.text!==query1399){query1399=input.text||'';page1399=0}
 const rows=matching(picked),pages=Math.max(1,Math.ceil(rows.length/8));page1399%=pages
 box('title','Search · '+rows.length+' / '+modes391[rule391],pos(0,1),false,gold,'font-size:12px;')
 for(const i of [0,1,2,3])if(box('filter1406'+i,labels[i][picked[i]]+' ▾',pos(1+(i>>1),1+i%2),true,picked[i]?gold:ice))popup1406=i
 for(const [j,c] of rows.slice(page1399*8,page1399*8+8).entries())if(box('sheet1399'+j,(c.n?'◆ '+c.n+' · ':'')+c.name,pos(3+(j>>1),1+j%2),true,c.n?gold:ice,`height:${gap-5}px;overflow:hidden;overflow-wrap:anywhere;`)){pick1407=0;format1270=c.id;proposal109=0;picker1273='';page1273=0;return}
 if(!rows.length)box('empty1399','No matches · reset filters',pos(4))
 const foot=i=>pos(7).replace(/width:([.0-9]+)px/,(_,w)=>'width:'+w*.239+'px;transform:translateX('+i*105+'%)')
 if(box('cancel','◂ Back',foot(0),true))logbook().route=0
 if(box('reset1399','Reset',foot(1),true,ice)){type1399=source1399=family1399=detail1406=page1399=0;input.text=query1399=''}
 if(box('prev1399','‹ '+(page1399+1)+' / '+pages,foot(2),true))page1399=(page1399+pages-1)%pages
 if(box('next1399','Next ›',foot(3),true))page1399=(page1399+1)%pages
}
const scenario391=o=>(o.variant1278>=20?(by1399.get(o.variant1278)?.name||'Unavailable'):o.variant1278===6?'Confrontation':o.variant1278===5?'Domination':o.clash1271&&size1278(o)<4?'Clash · '+size1278(o)+' per side':o.clash1271?'Cruiser Clash':o.short1270?'Fleet Battle':'Fleet Battle')+' · '+label1407(limit1407(o))
function lostParty1392(r,p,rows){
 if(!r?.privateMatch||!r.foe||!r.salt)return null
 for(const q of rows){const v=q.signal
 if(q.player&&q.player!==p&&v?.privateMatch&&v.salt===r.foe&&v.foe===r.salt&&v.side!==r.side&&v.rules391===r.rules391&&same1407(v,r)&&(v.variant1278||0)===(r.variant1278||0)&&!!v.short1270===!!r.short1270&&!!v.clash1271===!!r.clash1271&&!sameParty1391(p,q.player))return q}
 return null
}
function allowed1414(a,b){return !!(a?.player&&b?.player&&(a.online.direct1414||b.online.direct1414?a.online.direct1414===b.player&&b.online.direct1414===a.player:sameParty1391(a.player,b.player)))}
function seatFor1391(t,p){return !!(!t?.online?.pending1415&&t?.player&&t.player!==p&&t.online?.role109===1&&t.online.privateMatch&&!t.online.peer&&!t.online.foe&&!t.online.quit&&t.online.reserved1380===p)}
function sameParty1391(a,b){return !!a?.party?.id&&a.party.id===b?.party?.id}
function chosenFormat(o){
 return o.variant1278>=20?o.variant1278:o.variant1278===6?7:o.variant1278===5?3:o.clash1271?(size1278(o)===4?2:size1278(o)+3):+!!o.short1270
}
function referenceSheet(o){
 const id=chosenFormat(o)
 return by1399.get(id)??by1399.get(o.clash1271?2:0)
}
function pick1391(t){untimed=!!t.online.untimed;host391=t;pick1407=limit1407(t.online)===Infinity?100:limit1407(t.online);format1270=chosenFormat(t.online);rule391=t.online.rules391||0;confirm391=false;edit=null;wing=mineTab=false}
function browse391(pos){
 const priv=logbook().route===2
 const list=[...having('online')].filter(t=>t.player&&t.player!==me&&t.online.role109===1&&!t.online.pending1415&&!t.online.foe&&!t.online.quit&&!t.online.peer&&t.online.privateMatch===priv&&(!priv||!t.online.reserved1380||t.online.reserved1380===me)&&(!priv||t.online.reserved1380===me||sameParty1391(t.player,me)))
 list.sort((a,b)=>{const x=a.online,y=b.online;return (sort391?(+!!x.rules391-+!!y.rules391)||x.rules391-y.rules391:scenario391(x).localeCompare(scenario391(y)))||x.since-y.since||x.salt-y.salt})
 const n=Math.max(1,Math.ceil(list.length/4));page391%=n
 box('title','OPEN TABLES IN THIS ROOM  ·  '+(page391+1)+' / '+n,pos(0))
 if(list.length>1&&box('sort391','Sort · '+(sort391?'Rules':'Scenario')+' ↻',pos(1,1),true)){sort391=1-sort391;page391=0}
 if(n>1&&box('page391','Next page ▸',pos(1,2),true))page391=(page391+1)%n
 if(!list.length){const t=priv&&[...having('online')].find(q=>seatFor1391(q,me));if(t){if(box('party1391','REJOIN PARTY · '+(t.player.name||'Captain'),pos(3),true,ice))open('spawn:party/add/'+t.player)}else box('none391',priv?'Waiting for your host to finish fleet setup':'No public tables yet · new hosts appear here automatically',pos(3))}
 list.slice(page391*4,page391*4+4).forEach((t,j)=>{const mode=t.online.rules391||0;if(box('host391'+j,`${t.player.name||'Captain'} · ${scenario391(t.online)} · ${cap1278(t.online)}\n${mode&&mode<4?'HOMEBREW · ':''}${modes391[mode]}`,pos(j+2),true,mode?gold:ice)){pick1391(t)}})
 if(!priv&&!list.length&&box('host1411','HOST PUBLIC',pos(5),true,ice)){host391=null;format1270=-1;untimed=false;rule391=5;confirm391=false;role109=1;edit=null;return true}
 if(box('cancel','◂ BACK',pos(7),true))logbook().route=0
 return true
}
// Standard has four shared phases per round. Each book stores only its own two.
function stageHull(B,s,loss){
 const mode=B.books?.[0]?.online?.rules391
 if(mode>=1&&mode<=4){s.heldHull=Math.min(s.hp,loss);return}
 s.hp=Math.max(0,s.hp-loss)
}
function endHull(s){
 s.hp=Math.max(0,s.hp-s.pending-(s.heldHull||0));s.pending=0;s.heldHull=0
}
function hullBoxes(s){
 const n=s.heldHull||0
 return '■'.repeat(Math.max(0,s.hp-n))+'X'.repeat(n)+'□'.repeat(Math.max(0,s.max-s.hp))
}
function standard1397(B){return B.books?.[0]?.online?.rules391===5}
function round1397(B){return turn>>(standard1397(B)?2:1)}
function index1397(B){return standard1397(B)?2*(turn>>2)+(turn&1):turn}
function acts1397(B,team){return !standard1397(B)||team===(((turn>>1)&1)^(B.sheet?.first||0))}
function schedule391(B,k){
 if(!B.books?.[0]?.online.rules391)return null
 const cached=B.draw391
 const stamp=B.books.map(q=>[q.online.decisions?.length||0,q.online.tieVotes?.length||0].join(":")).join('/')+'|'+B.books.map(({online:o})=>o.count>k?'done':o.steps391||0).join(':')
 if(cached?.k===k&&(!cached.total||cached.paid||cached.stamp===stamp&&!cached.prompt))return cached
 const mode=B.books[0].online.rules391;let z=(B.books[0].online.salt^B.books[1].online.salt^Math.imul(733,k+1))>>>0
 const rand=()=>((z=(Math.imul(z,1664525)+1013904223)>>>0)/4294967296)
 const pool=[],avg=[0,0],num=[0,0],seq=[]
 const shared=(mode===2||mode===3)&&B.books.every(q=>q.online.roundOrder)
 // Movement is replayed before shooting on recovery. Keep the opening ranks,
 // not the force choices or the mutable pool. Still advance this phase's RNG.
 const round=k>>1
 const prior=shared&&B.roundOrder?.round===round?B.roundOrder:null
 const admirals=prior?.admirals||B.units.map(f=>f.flat().find(s=>s.hp&&s.admiral1330&&!s.bridge)?.rankLd||0)
 B.units.forEach((fleet,team)=>fleet.forEach((group,j)=>{
  const live=group.filter(q=>q.hp);if(!live.length)return
  const tie=rand(),saved=prior?.groups.find(u=>u.team===team&&u.j===j)
  if(saved){pool.push({...saved});return}
  const ld=leadership(group)
  const rank=ld+initiativeSpeed(live)+10-(group[0].escort?group.reduce((n,s)=>n+s.max,0):Math.max(...live.map(s=>s.max)))-live.filter(s=>!s.escort&&s.hp<=s.max/2).length
  const unit={team,j,rank,tie}
  if(mode===2&&B.books.every(q=>q.online.rankTie))Object.assign(unit,{i:rank,ld,adm:admirals[team]})
  pool.push(unit);avg[team]+=rank;num[team]++
 }))
 const advantage=prior?.advantage||initiativeEdge(avg,num)
 if(shared&&!prior)B.roundOrder={round,admirals,advantage,groups:pool.map(u=>({...u}))}
 if(mode===5){const team=((k>>1)&1)^(B.sheet?.first||0),packed=B.books[team].online.sequence1411?.[2*(k>>2)+(k&1)]||0
 const rank=j=>((packed>>(j*3))&7)||8
 seq.push(...pool.filter(a=>a.team===team).sort((a,b)=>rank(a.j)-rank(b.j)))}
 else if(mode===4){
  const first=(k>>1)%2,groups=[pool.filter(a=>a.team===first),pool.filter(a=>a.team!==first)]
  for(let j=0;j<Math.max(groups[0].length,groups[1].length);j++)for(const row of groups)if(row[j])seq.push(row[j])
  }else{
  if(mode===2&&B.books.every(q=>q.online.rankTie)){
   pool.sort((a,b)=>compareInitiative(a,b,k%2===0))
  }else if(mode===2)pool.sort((a,b)=>(k%2?-1:1)*(a.rank-b.rank)||a.tie-b.tie)
  const {edge,gap,extra}=advantage
  const draw=settleDraw(B,k,mode,pool,rand,mode===3?extra:0,edge,gap);draw.stamp=stamp
  return B.draw391=draw
 }
 return B.draw391={k,seq}
}
function active391(B,k){const draw=schedule391(B,k);if(!draw)return null;const used=[0,0];for(const a of draw.seq){const o=B.books[a.team].online;if(o.count<=k&&used[a.team]++>=(o.steps391||0))return a}return null}
function duelSheet(o){return o.variant1278>=20?by1399.get(o.variant1278):null}
function make(a,b,h){
 let sheet=duelSheet(a.online)
 const ids=[a.online.list,b.online.list],modern=ids.every(id=>options[id-1]),names=modern?ids.map(fleetName):['Gothic','Incursion']
 if(modern)for(const [i,t] of [a,b].entries())if(t.online.clash1271)names[i]=options[ids[i]-1][0]+' · Clash'
 const ships=[],units=[[],[]];let seed=(a.online.salt^b.online.salt)||713
 for(let team=0;team<2;team++){
 const B=modern?unpack(h,[a,b][team].online,team,a.online.foe===b.online.salt&&b.online.foe===a.online.salt):h.build(team)
 const lead1331=modern&&a.online.lead1331&&b.online.lead1331&&!a.online.clash1271,ork1331=lead1331&&B.list==='greentide',chaos1331=lead1331&&['incursion','crusade13','renegades'].includes(B.list)
 if(chaos1331&&B.cmd&&h.cost1331){let best=-1;B.units.forEach((u,j)=>u.ships.forEach((cls,i)=>{if(h.classes[cls].escort)return;const v=h.cost1331(B,u,cls);if(v>best){best=v;B.adm={u:j,s:i}}}))}
 const F=h.fleet(B)
 const navy1330=modern&&a.online.roll1330&&b.online.roll1330&&!a.online.clash1271&&['gothic','bakka','armageddon','bastion'].includes(B.list)&&F.cmd&&!F.cmd.master397&&!F.cmd.rath354
 let die1330=(seed^Math.imul(team+1,0x9e3779b9))>>>0
 const fits1328=new Map()
 for(const u of F.units){let face=0;for(const pair of u.ships){if(!face||!h.classes[pair[0]].escort){die1330=(Math.imul(die1330,1664525)+1013904223)>>>0;face=1+Math.floor(die1330*6/4294967296)}fits1328.set(pair[1],{face,u:B.units[u.slot80??F.units.indexOf(u)],i:u.ships.indexOf(pair),ups:u.up||[]})}}
 // Keep every ship and its original leader; extra units share orders with the smallest group.
 if(ids[team]>12){while(F.units.length>5){const u=F.units.pop(),g=F.units.reduce((a,b)=>a.ships.length<b.ships.length?a:b);g.ships.push(...u.ships)}}
 F.units.forEach((u,j)=>{
 const group=[];units[team].push(group)
 u.ships.forEach(([cls,name],k)=>{
 const c=h.classes[cls],x=(j-(a.online.clash1271?(size1278(a.online)-1)/2:2))*1.95+(k-(u.ships.length-1)/2)*.32,z=(team?-1:1)*(a.online.variant1278===6?3.55:2.9),yaw=team?Math.PI:0
 const {ups,u:origin,i:slot}=fits1328.get(name),profile1328=ups.length&&ids[team]>12?h.fit1328?.(B,origin,slot):null
 const skin79=profile1328?.skin79||yard253({cls,ups})||(cls==='victory'?'victoryHull247':cls)
 const t=spawn({[skin79]:true,label:true,at:[1,x,.24,z],size:h.sizes[skin79]??h.sizes[cls]??[.32,.17,.8],rotation:[0,yaw,0]})
 const tag=spawn({label:true,at:[1,x,.46,z],style:`font:bold 16px Georgia;color:${team?'#ffac92':'#91e5ff'};text-shadow:0 0 4px black;background:#100d19cb;white-space:nowrap;pointer-events:none;padding:1px 4px`,text:''})
 localThings.push(t,tag)
 const fitted=ups.includes('mineSwap'),command=F.cmd?.aboard===name?F.cmd:null
 const weapons=(profile1328?.weapons||c.weapons).map(w=>fitted&&w.bays?{mine:w.bays,loaded:true}:{...w})
 const marine1279=B.list==='crusade',mech1279=B.list==='explorator',naval1330=navy1330&&!['smbarge','smstrike','nova','gladius','hunter'].includes(cls),crew=c.ldFix??(naval1330||ork1331||chaos1331?(c.ldt||h.lists?.[B.list]?.ld||[6,7,7,8,8,9])[fits1328.get(name).face-1]:(marine1279?9:8))
 const s={...c,...profile1328,boss1331:ork1331&&["kroolboy","dethdeala","slamblasta","gorbag","hammer74"].includes(cls),line1331:ork1331&&(c.kind??(c.escort?"esc":c.large?"bb":"cr"))==="cr"&&!origin?.support66,free1331:command?.free79,flag1330:!!naval1330&&!c.escort&&!c.defence&&!c.transport&&!origin?.support66,admiral1330:!!command,rankLd:command?.ld||0,marine1279,mech1279,weapons,cls,skin79,x,z,yaw,name,team,j,t,tag,max:c.hp,officerCost79:command?.pts||0,flagRolls:(command?.rerolls||0)*(bagMode(a.online.rules391)?2:1),crew1105:crew,ld:command?(h.chief1328?.({crew80:crew,shadow5:c.shadow5,faction:h.lists?.[B.list]?.fac},command)??command.ld??crew):crew,
  points:(h.points[cls]??0)+(command?.pts||0)+(fitted?fee46(cls,ups,'mineSwap'):0)}
 if(ids[team]<=12)fitChampion(s,ups,bagMode(a.online.rules391))
 ships.push(s);group.push(s)
 })})
 if(ids[team]>12&&!a.online.clash1271){const fleet=ships.filter(s=>s.team===team),sum=fleet.reduce((n,s)=>n+s.points,0);let used=0;for(const [i,s] of fleet.entries()){s.points=i===fleet.length-1?1000-used:Math.round(s.points*1000/sum);used+=s.points}}
 }
 const convoy=sheet?.k==='convoy',warGroups=convoy?units.flat().slice():null
 if(convoy)freight1400(h,ships,units)
 if(sheet)deploy1399(ships.filter(s=>!s.cargo1400),sheet)
 if(sheet?.k==='breaker')line1403(h,ships,units)
 if(sheet?.k==='blockade'){
 let roll=(a.online.salt^b.online.salt)>>>0
 const draw=n=>{roll=(Math.imul(1664525,roll)+1013904223)>>>0;return Math.floor(n*roll/4294967296)}
 sheet={...sheet,first:draw(2)}
 const cols=[[],[],[]];for(const group of units[1])cols[draw(3)].push(...group)
 for(const [j,col] of cols.entries())for(const [i,s] of col.entries()){
 const n=Math.min(5,col.length);s.x=-6+j*4+4*((i%n)+.5)/n;s.z=-2.55+Math.floor(i/n)*.72;s.yaw=Math.PI}
 for(const s of units[0].flat())s.yaw=0
 localThings.push(spawn({label:true,at:[1,0,.04,-4],rotation:[-Math.PI/2,0,0],text:'◆    BREAK THROUGH    ◆',style:'width:1200px;height:42px;text-align:center;font:bold 24px Georgia;color:#ffe596;border-bottom:5px solid #efbe55;background:#ca921f33;pointer-events:none;'}))
 }
 if(sheet?.k==='rescue'){
 const fleet=units[1].flat(),q=fleet.find(t=>t.admiral1330&&!t.escort)||fleet.filter(t=>!t.escort).sort((a,b)=>b.points-a.points)[0]||fleet[0]
 if(q){q.rescue=true;q.x=q.z=0;q.yaw=-Math.PI/2
 localThings.push(spawn({label:true,at:[1,5.95,.04,0],rotation:[-Math.PI/2,0,Math.PI/2],text:'◆   FLAGSHIP EXIT   ◆',style:'width:790px;text-align:center;font:bold 22px Georgia;color:#ffe596;border-bottom:5px solid #efbe55;pointer-events:none;'}))}
 }
 const layout=agreed109(a,b),terrain=[]
 if(layout===16777216)terrain.push(...read1253(a.online.map109?a.online:b.online));else if(layout){for(let i=0;i<24;i++)if(layout&(1<<i))terrain.push({kind:'rocks',x:(i%8-3.5)*1.42,z:Math.floor(i/8)*1.45-1.45,a:.72,b:.44,rot:0})}
 else {let v=seed>>>0;for(const sign of [-1,1]){v=(Math.imul(v,1664525)+1013904223)>>>0;terrain.push({kind:'rocks',x:sign*(1.2+v%290/100),z:((v>>>12)%201-100)/100,a:.82,b:.58,rot:0})}}
 const beacons1278=a.online.variant1278===5?charter67(1+(seed>>>0)%6).spots:null
 if(beacons1278){terrain.length=0;for(const [i,p] of beacons1278.entries()){
 p.x*=.66;p.z*=.66;localThings.push(spawn({label:true,at:[1,p.x,.035,p.z],rotation:[-Math.PI/2,0,0],text:'◆ '+(i+1),style:'width:300px;height:300px;border:4px solid #ffce68;border-radius:50%;color:#ffe59b;background:#ffcf5612;font:bold 26px Georgia;line-height:296px;text-align:center;pointer-events:none;'}))}}
 if(sheet?.k==='rescue')for(let i=terrain.length-1;i>=0;i--){const r=terrain[i];if(Math.hypot(r.x,r.z)<.45+(r.r||Math.max(r.a,r.b)))terrain.splice(i,1)}
 if(sheet?.k==='breaker')for(let i=terrain.length-1;i>=0;i--){const r=terrain[i];if(ships.some(q=>q.line1403&&dist(q,r)<.31+(r.r||Math.max(r.a,r.b))))terrain.splice(i,1)}
 for(const r of terrain){if(r.kind==='rocks')localThings.push(spawn({rocks:true,label:true,at:[1,r.x,.12,r.z],size:[2*r.a,.5,2*r.b],rotation:[0,-r.rot,0]}));else if(r.r)localThings.push(spawn({planet:true,label:true,at:[1,r.x,-r.r*.33,r.z],size:[2*r.r,2*r.r,2*r.r],color:r.kind==='moon'?[.55,.01,60]:[.6,.16,205]}));else localThings.push(spawn({label:true,at:[1,r.x,.1,r.z],rotation:[-Math.PI/2,-r.rot,0],text:r.kind==='rift'?'RIFT':'CLOUD',style:`width:${200*r.a}px;height:${200*r.b}px;line-height:${200*r.b}px;border-radius:50%;text-align:center;font:bold 15px Georgia;color:white;background:${r.kind==='rift'?'#a451cdc9':'#5988b5bb'};border:2px solid #ead6fa;pointer-events:none;`}))}
 return {sheet,convoy,warGroups,awardLists1327:modern?ids.map(id=>h.lists?.[options[id-1][1]]):null,beacons1278,held1278:[0,0],clash1271:!!a.online.clash1271,opponent188:modern?{id:(a===seat?b:a).online.list,B:unpack(h,(a===seat?b:a).online,0,true)}:null,name188:(a===seat?b:a).player?.name,composition:profile(ships.filter(s=>s.team===(a===seat?0:1)),s=>s.points),names,waves:[],mines:[],sparks:[],mineId:0,price:a.online.clash1271?cap1278(a.online):modern?1000:980,terrain,books:[a,b],side:a===seat?0:1,ships,units,dice(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return 1+Math.floor(seed/4294967296*6)},score:[0,0],log:'',shots:[]}
}
// Scale solo bands to the duel board. Stagger ranks when a narrow band fills.
function freight1400(h,ships,units){
 // Two cargo commands, three warship commands. Score the original squadrons separately.
 const fleet=units[1];while(fleet.length>3){const spare=fleet.pop(),j=fleet.reduce((a,u,i)=>u.length<fleet[a].length?i:a,0);fleet[j]=fleet[j].concat(spare);for(const s of spare)s.j=j}
 const groups=addFreight([{}, {units:[]}],1,1000,h.freight1400)[1].units
 for(const [n,u] of groups.entries()){
 const j=fleet.length,group=[];fleet.push(group)
 for(const [i,[cls,name]] of u.ships.entries()){
 const x=(n?2.6:-2.6)+(i-2)*.58,z=-3.64,c=h.classes[cls],yaw=Math.PI
 const t=spawn({transport:true,label:true,at:[1,x,.24,z],size:h.sizes[cls]||[.24,.14,.48],rotation:[0,yaw,0]})
 const tag=spawn({label:true,at:[1,x,.46,z],style:'font:bold 15px Georgia;color:#ffe788;background:#140f19d9;white-space:nowrap;pointer-events:none;',text:''});localThings.push(t,tag)
 const s={...c,cls,name,t,tag,x,z,yaw,j,team:1,cargo1400:true,max:c.hp,ld:8,points:0,weapons:c.weapons.map(w=>({...w}))};ships.push(s);group.push(s)
 }}
 localThings.push(spawn({label:true,at:[1,0,.04,3.96],rotation:[-Math.PI/2,0,0],text:'▼   CARGO EXIT   +100 VP   ▼',style:'width:1180px;text-align:center;color:#ffe788;border-bottom:5px solid #ffd260;font:bold 26px Georgia;pointer-events:none;'}))
}
function line1403(h,ships,units){
 const guest=units[1],fleet=guest.flat();let sum=fleet.reduce((v,q)=>v+q.points,0)
 while(sum>lineAllowance&&fleet.length>1){const q=fleet.filter(t=>!t.admiral1330).sort((a,b)=>Math.abs(sum-lineAllowance-a.points)-Math.abs(sum-lineAllowance-b.points))[0];if(!q)break
 sum-=q.points;fleet.splice(fleet.indexOf(q),1);ships.splice(ships.indexOf(q),1);guest[q.j].splice(guest[q.j].indexOf(q),1);destroy(q.t);destroy(q.tag);localThings=localThings.filter(t=>t!==q.tag&&t!==q.t)}
 for(let j=guest.length-1;j>=0;j--)if(!guest[j].length)guest.splice(j,1)
 while(guest.length>4)guest[3].push(...guest.pop())
 guest.forEach((g,j)=>g.forEach(q=>q.j=j))
 for(const team of [0,1]){const row=units[team].flat();row.forEach((q,i)=>{q.x=11*((i+.5)/row.length-.5);q.z=team?-3:3.5;q.yaw=team?Math.PI:0})}
 const j=guest.length,g=[];guest.push(g)
 for(const [i,cls] of lineRules.mix.entries()){
 const x=(i-2)*1.65,z=0,c=h.classes[cls],name='Bulwark '+(i+1)
 const t=spawn({[cls]:true,label:true,at:[1,x,.24,z],size:h.sizes[cls]||[.42,.3,.42],rotation:[0,Math.PI,0]}),tag=spawn({label:true,at:[1,x,.46,z],style:'font:bold 16px Georgia;color:#ffe58c;background:#160d19dc;white-space:nowrap;',text:''});localThings.push(t,tag)
 const q={...c,x,z,cls,name,t,tag,j,team:1,line1403:true,ld:8,max:c.hp,yaw:Math.PI,points:lineRules.price,weapons:c.weapons.map(w=>({...w}))};ships.push(q);g.push(q)}
 localThings.push(spawn({label:true,at:[1,0,.04,-4],rotation:[-Math.PI/2,0,0],text:'◆   CAPITAL EXIT   ◆',style:'width:1200px;text-align:center;font:bold 24px Georgia;color:#ffe596;border-bottom:5px solid #efbe55;pointer-events:none;'}))
}
function result1403(B){const lost=B.ships.filter(q=>q.line1403&&!q.hp).length,exit=B.ships.some(q=>!q.team&&!q.escort&&q.escaped);return breachReport(lost,exit)}
function through1402(s,p){let a=s;for(const b of [p.pivotAt,p.second257,p])if(b){if(b.z< -4){const x=a.x+(b.x-a.x)*(-4-a.z)/(b.z-a.z);return Math.abs(x)<=6}if(Math.abs(b.x)>6||b.z>4)return false;a=b}return false}
function bonus1402(B){let n=0;for(const g of B.units[0]){
 if(g[0].escort){const pts=g.reduce((v,s)=>v+(s.escaped?s.points-(s.bridge?s.officerCost79||0:0):0),0);n+=g.filter(s=>!s.hp&&!s.fled).length*2>=g.length?fractionVP(pts,4):pts}
 else for(const s of g)if(s.escaped)n+=s.fled<=s.max/2?fractionVP(s.points,4):s.points
 }return n}
function deliver1400(s,p){let a=s;for(const b of [p.pivotAt,p.second257,p])if(b){if(Math.abs(b.x)>6||Math.abs(b.z)>4)return missionExit(s,{...b,pts:[a,b]});a=b}return false}
function count1400(B){let saved=0,lost=0,live=0;for(const s of B.ships)if(s.cargo1400){if(s.hp)live++;else if(s.escaped)saved++;else lost++}return {saved,lost,live,line:`Cargo ${saved} through · ${lost} lost · ${live} left`}}
function deploy1399(ships,c){
 const placed=[]
 for(const team of [0,1]){
 const zones=c.zones(team)||[],fleet=ships.filter(s=>s.team===team),[w,h]=c.table
 for(const [i,s] of fleet.entries()){
 const z=zones[i%zones.length];if(z&&w&&h&&[z.x0,z.x1,z.z0,z.z1,z.yaw].every(Number.isFinite)){
 const f=(Math.floor(i/zones.length)+.5)/Math.ceil((fleet.length-i%zones.length)/zones.length),wide=z.x1-z.x0>=z.z1-z.z0
 s.x=(z.x0+(z.x1-z.x0)*(wide?f:.5))*120/w;s.z=(z.z0+(z.z1-z.z0)*(wide?.5:f))*80/h;s.yaw=z.yaw}
 const x=Math.max(-5.65,Math.min(5.65,s.x)),y=Math.max(-3.65,Math.min(3.65,s.z));s.x=x;s.z=y
 for(let k=1;k<=240&&placed.some(p=>Math.hypot(p.x-s.x,p.z-s.z)<.39);k++){s.x=Math.max(-5.7,Math.min(5.7,x+.25*Math.sqrt(k)*Math.cos(k*2.4)));s.z=Math.max(-3.7,Math.min(3.7,y+.25*Math.sqrt(k)*Math.sin(k*2.4)))}
 placed.push(s)
 }}
}
const dist=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z)
const arc=(h,s,t)=>h.arc(h.bearing(s,t.x,t.z))
// Segment in ellipse-local space, including endpoints. Keep the two legs of a turn separate.
function through(B,s,t){return B.terrain.some(r=>{
 const [ax,az]=local1254(r,s.x-r.x,s.z-r.z),[dx,dz]=local1254(r,t.x-s.x,t.z-s.z),x=ax/r.a,z=az/r.b,u=dx/r.a,v=dz/r.b
 const k=Math.min(1,Math.max(0,-(x*u+z*v)/(u*u+v*v||1)))
 return (x+k*u)**2+(z+k*v)**2<=1
})}
function crosses(B,s,t){return through(B,s,t.pivotAt)||(t.second257?through(B,t.pivotAt,t.second257)||through(B,t.second257,t):through(B,t.pivotAt,t))}
// Movement byte: course in low 3 bits. 8 skip, 16 Lock On, 24 New Heading, 32 Brace, 40 Full, 48 Retros. 64 requests a flagship retry.
// All are read from both immutable books, including on resume. No extra network fields.
// Fire byte: priority 0–5, CAP 1–5 << 3, 6 << 3 mixed escort, 64 holds bays/mines, 128 holds torps.
const empty=u=>u.some(s=>s.hp&&s.weapons.some(w=>(w.torp||w.bays||w.mine)&&!w.loaded))
const leadership=u=>Math.max(...u.filter(s=>s.hp).map(s=>s.ld??8))
const flagship=fleet=>fleet.flat().find(s=>s.hp&&!s.bridge&&s.flagRolls)
const localOfficer=g=>g.find(s=>s.hp&&!s.bridge&&s.shipRolls)
function commandBalance(fleet,draw,team){
 const fleetLeft=(flagship(fleet)?.flagRolls||0)-(draw?.paid?0:draw?.spent?.[team]||0)
 let local=0,champ=false
 for(let j=0;j<fleet.length;j++)for(const s of fleet[j]){
  if(s.shipRolls==null)continue
  champ=true
  if(s.hp&&!s.bridge)local+=Math.max(0,s.shipRolls-Number(!draw?.paid&&draw?.localSpent?.[team]===j))
 }
 return {fleetLeft,champ,local,label:champ?`↻${fleetLeft} C${local}`:`↻${fleetLeft}`}
}
function payDraw(B,d){
 if(!d?.spent||d.paid||d.prompt)return
 d.paid=true
 d.spent.forEach((n,t)=>{const c=flagship(B.units[t]);if(c)c.flagRolls=Math.max(0,c.flagRolls-n)
  const j=d.localSpent?.[t];if(j!=null){const s=localOfficer(B.units[t][j]);if(s)s.shipRolls--}
 })
}
const reduced=s=>s.brace54||s.boost||s.retros||s.heading257
function reload(B,fleet,order){
 let failed=false,n=0,ok=0
 for(const group of fleet){
  group.reload='';const request=order(group[0])&56,stance=request===16?'Lock':request===24?'Heading':request===32?'Brace':request===40?'Full':request===48?'Retros':''
  for(const s of group){s.heading257=false;s.lock54=false;s.brace54=false;s.boost=0;s.retros=false}
  if(!group.some(s=>s.hp)||!stance&&!empty(group))continue
  if(request===8){group.reload='Skip';continue}
  if(failed&&request!==32){group.reload='Blocked';continue}
  n++;const ld=leadership(group),flag=flagship(fleet)
  let v=B.dice()+B.dice(),trace=''+v
  const officer=localOfficer(group)
  if(v>ld&&(officer||flag)&&(order(group[0])&64)){if(officer)officer.shipRolls--;else flag.flagRolls--;v=B.dice()+B.dice();trace+='→'+v}
  if(v>ld&&request!==32)failed=true
  group.reload=(stance||'Reload')+' '+trace+(v>ld?' fail':' pass')
  if(v<=ld){ok++;const boost=request===40?B.dice()+B.dice()+B.dice()+B.dice():0
  if(boost)group.reload+=' +'+boost+'cm'
  for(const s of group){if(stance){s.heading257=request===24;s.lock54=request===16;s.brace54=request===32;s.boost=boost;s.retros=request===48}else for(const w of s.weapons)if(w.mine||w.torp||w.bays)w.loaded=true}}
 }
 return n?ok+'/'+n:'–'
}
function moveDuel(B,order,checks){
 let risks=0,failed=0,damage=0
 const seq=schedule391(B,turn)?.seq
 for(const group of seq?seq.map(a=>B.units[a.team][a.j]):B.units.flat()){
 const touched=[]
 for(const s of group)if(s.hp){const p=course(s,order(s)&7);s.impact=0;if(exits(p)){if((B.sheet?.k==='blockade'||B.sheet?.k==='breaker'&&!s.escort)&&!s.team)s.escaped=through1402(s,p);if(s.cargo1400||s.rescue)s.escaped=deliver1400(s,p);s.fled=s.hp;s.hp=0;continue}if(crosses(B,s,p))touched.push(s);s.still67=dist(s,p.pivotAt)+dist(p.pivotAt,p)<.499999;Object.assign(s,p)}
 if(!touched.length)continue
 risks++;const escort=touched[0].escort,pass=()=>B.dice()+B.dice()+(touched[0].boost?B.dice():0)<=leadership(group)
 if(pass()||escort&&pass())continue
 failed++;let pool=B.dice()
 for(const [i,s] of touched.entries()){
 const n=escort?Math.ceil(pool/(touched.length-i)):i?B.dice():pool
 if(escort)pool-=n
 s.impact=n;damage+=n
 }
 }
 B.log=`Rocks ${failed}/${risks} failed · ${damage} hits`+(checks.every(t=>t==='–')?'':` · Orders ${checks.join(' : ')}`)
}
function bears(h,s,t,w){const d=dist(s,t)*10;return d<=(w.range??(w.bays?40:w.speed??30))+.001&&d>=(w.min??0)&&(w.bays||h.arcs(w).includes(arc(h,s,t)))}
function course(s,n,boost=s.boost,retros=s.retros,heading=s.heading257){
 if(s.line1403)return {x:s.x,z:s.z,yaw:s.yaw,pivotAt:{x:s.x,z:s.z}}
 const reverse=n===5||n===6;if(reverse)n-=4
 if(boost)n=0
 const angle=(s.lock54||s.engine?0:([0,1,-1,0,0][n]))*(s.turn??45)*Math.PI/180
 const d=(boost||0)*.1+(n===4&&retros!==false?0:Math.max(0,s.speed-(s.thrusters?10:0)-(s.hp<=s.max/2?5:0))*(n>=3?.05:.1))
 const p=Math.min(d,(s.pivot||0)*.1)
 if(heading&&angle&&d>0&&d+.00001>=2*p){
  const leg=(o,y,v)=>({x:o.x-v*Math.sin(y),z:o.z-v*Math.cos(y)})
  const pivotAt=leg(s,s.yaw,p),span=p||d/2,second257=leg(pivotAt,s.yaw+angle,span),yaw=s.yaw+(reverse?0:2*angle)
  return {...leg(second257,yaw,Math.max(0,d-p-span)),yaw,pivotAt,second257}
 }
 const a=s.yaw+(d>0&&d+.00001>=(s.pivot||0)*.1?angle:0),cl=(v,l)=>Math.min(l,Math.max(-l,v));return {pivotAt:{x:s.x-p*Math.sin(s.yaw),z:s.z-p*Math.cos(s.yaw)},yaw:a,x:cl(s.x-p*Math.sin(s.yaw)-(d-p)*Math.sin(a),100),z:cl(s.z-p*Math.cos(s.yaw)-(d-p)*Math.cos(a),100)}
}
function exits(p){return !!p.second257&&(Math.abs(p.second257.x)>6||Math.abs(p.second257.z)>4)||Math.abs(p.x)>6||Math.abs(p.z)>4||Math.abs(p.pivotAt.x)>6||Math.abs(p.pivotAt.z)>4}
function warning(u,n){return u.some(s=>s.hp&&(exits(course(s,n,0,false,false))||(held[s.j]&56)===24&&exits(course(s,n,0,false,true))||(held[s.j]&56)===40&&exits(course(s,0,24))))}
function markSharedEnd(B){
 const mode=B.books[0].online.rules391
 if(!(mode>=1&&mode<=4))return
 let changed=false
 for(const s of B.ships)if(s.hp&&s.pending>0){
  s.heldHull=Math.min(s.hp,s.pending+(s.heldHull||0));s.pending=0
  changed=true
 }
 if(!changed)return
 B.log='X · Hull damage at shared End'
 snapshot(B,'Pending damage')
 // Presentation only. Completed phases reconstructed on rejoin must not flash.
 if(seat.online.count===turn+1)for(const s of B.ships)if(s.hp&&s.heldHull){
  s.endTrack=hullBoxes(s);s.trackUntil=time.now+2
 }
}
function duelDamageTrack(ships){
 const losses=ships.map(s=>s.hp?Math.min(s.hp,s.heldHull||0):0)
 return {losses,pending:losses.reduce((total,n)=>total+n,0)}
}
// Rotate in the same line as the objective; never displace the phase or clock.
function duelDispatch(B,now){
 const objective=B.sheet?.k==='rescue'?(B.ships.some(q=>q.rescue&&q.hp)?'Flagship → gold · loss costs double':B.ships.some(q=>q.rescue&&q.escaped)?'Flagship rescued':'Flagship lost · double VP'):B.sheet?.k==='breaker'?result1403(B).line:B.sheet?.k==='blockade'?'Breakthrough · '+B.ships.filter(s=>s.escaped).length+' through · +'+bonus1402(B)+' VP':B.convoy?count1400(B).line:B.sheet?B.sheet.name+' · VP':B.beacons1278?'Hold 15 cm · uncontested · first to 10':''
 const pages=B.splitPages
 if(!pages?.length||!B.log?.includes(' · Split Ld '))return objective||B.log
 const tick=Math.floor(Math.max(0,now-B.splitSince)/2.6)
 if(!objective)return pages[tick%pages.length]
 // Up to two volleys between reminders; the End summary closes each cycle.
 const slot=tick%(pages.length+Math.ceil(pages.length/2))
 return slot%3===2?objective:pages[slot-Math.floor(slot/3)]||objective
}
function snapshot(B,who){
 const r=B.rec??={meta:B.ships.map(s=>({cls:s.skin79||s.cls,name:s.name,team:s.team,base:radius(s),maxHp:s.max,escort:!!s.escort,size:[s.t.size.x,s.t.size.y,s.t.size.z]})),snaps:[]};
 r.snaps.push({turn:1+round1397(B),who,...duelDamageTrack(B.ships),ships:new Float32Array(B.ships.flatMap(s=>[s.x,s.z,s.yaw,s.hp,s.hp?9:s.hulk===2?19:s.hulk?3:0])),blasts:(B.blasts||[]).flatMap(q=>[q.x,q.z]),ord:B.waves.map(m=>({x:m.x,z:m.z,id:m.id,team:m.team,title:title(m)})).concat((B.mines||[]).map(({x,z,id,team})=>({x,z,id,team,title:'✦ MINE'}))),log:[{line:who,sub:B.log}]});
 if(B.end&&!B.rec.awarded){B.rec.awarded=true;if(!B.sheet)settle(B);if(B.rating)for(const t of B.ships)if(!t.hp&&!t.fled&&t.team!==B.side)sink(t.finish);try{page.moment("Fleet Duel · "+B.end+" · "+B.score.join(":"),7,3)}catch{}}
 if(B.end){capture(r,{terrain:B.terrain,result:B.end+' · You '+B.score[B.side]+' : '+B.score[1-B.side]+' rival'},'FLEET DUEL',B.names.join(' vs '));duelResult(r.film)}
}
const radius=s=>footprint(s)
function deckPower(s,w){
 const bays=w.bays||w.mine
 if(!bays)return 0
 const n=bays*(2-Number(!!s.port)-Number(!!s.starboard))/2
 return s.hp<=s.max/2?Math.ceil(n/2):n
}
function launch(B,s,n){
 for(let i=0;i<n;i++){
  const a=s.yaw+(i-(n-1)/2)*.55,x=s.x-radius(s)*Math.sin(a),z=s.z-radius(s)*Math.cos(a)
  const body=spawn({label:true,glowball:3,at:[1,x,.32,z],size:[.105,.105,.105],color:s.team?[.76,.23,25]:[.82,.19,208]})
  localThings.push(body);B.mines.push({id:++B.mineId,x,z,team:s.team,body})
 }
}
// One 10cm pursuit per shared ordnance phase. No dependence on the launcher's survival.
function hunt(B,impact,side){
 B.mines=B.mines.filter(m=>{
  if(m.team!==side)return true
  let t=null,d=Infinity
  for(const q of B.ships)if(q.hp&&q.team!==m.team&&dist(m,q)<d){t=q;d=dist(m,q)}
  if(!t)return true
  const travel=Math.max(0,d-radius(t)-.1),fraction=Math.min(1,travel)/(d||1)
  const dx=(t.x-m.x)*fraction,dz=(t.z-m.z)*fraction
  const along=(q,r)=>entry((m.x-q.x)/r,(m.z-q.z)/r,dx/r,dz/r)
  const cap=B.waves.filter(w=>w.team!==m.team&&w.f&&along(w,.2)<=1).sort((a,b)=>along(a,.2)-along(b,.2))[0]
  const stop=cap?along(cap,.2):1
  if((B.blasts||[]).some(b=>along(b,.19)<=stop)&&B.dice()===6){m.left=.55;B.sparks.push(m);return false}
  m.x+=dx*stop;m.z+=dz*stop
  if(cap){strip(cap,1);if(!cap.n){B.waves.splice(B.waves.indexOf(cap),1);localThings.splice(localThings.indexOf(cap.tag),1);destroy(cap.tag);cap.left=.55;B.sparks.push(cap)}m.left=.55;B.sparks.push(m);return false}
  if(travel>1.000001)return true
  m.hit=impact(m,t);m.left=.55;B.sparks.push(m);return false
 })
}
function showMine(m,dt){
 const p=m.body.at,k=Math.min(1,dt*9)
 p.x+=(m.x-p.x)*k;p.z+=(m.z-p.z)*k
}
function drawMines(B,dt){
 for(const m of B.mines)showMine(m,dt)
 for(const m of B.waves){
  showMine(m,dt)
  m.tag.at.x=m.body.at.x;m.tag.at.z=m.body.at.z
  const label=(m.bomb?'#'+m.id+' ':'')+title(m);if(m.tag.text!==label)m.tag.text=label
 }
 if(B.sparks.length)B.sparks=B.sparks.filter(m=>{
  showMine(m,dt);m.left-=dt
  if(m.left<=0){localThings.splice(localThings.indexOf(m.body),1);destroy(m.body);return false}
  if(m.left<.3){const size=m.left*(m.hit?1.4:.4);m.body.size=[size,size,size];m.body.glowball=4}
  return true
 })
}
// XR Appendix 5. Each locked pair resolves on both devices together.
const repairs63=['fire','engine','thrusters','prow','port','starboard','dorsal']
const damage63={fire:'Fire',engine:'Engine',thrusters:'Thrust',prow:'Prow',port:'Port',starboard:'Stbd',dorsal:'Dorsal',bridge:'Bridge',collapse:'Shields'}
const mount63=w=>w.mount||({left:'port',right:'starboard',front:'prow'})[w.arc]
const offline63=(s,w)=>!w.mine&&!w.bays&&!!s[mount63(w)]
const flags63=s=>Object.keys(damage63).filter(k=>s[k]).map(k=>damage63[k]+(s[k]>1?'×'+s[k]:'')).join(' ')
function critical63(s,c,roll){
 const mines=s.weapons.some(w=>w.mine),deck=mines||s.weapons.some(w=>w.bays)
 for(;c<=5;c++){
  const key=['dorsal','starboard','port','prow'][c-2],side=c===3||c===4
  if(!s.weapons.some(w=>mount63(w)===key)&&!(side&&deck))continue
  s[key]=(s[key]||0)+1
  return side&&mines?Math.ceil(roll()/2):0
 }
 if(c<=8){const k=c===6?'engine':c===7?'fire':'thrusters';s[k]=(s[k]||0)+1;return c===7?0:1}
 if(c===9&&!s.bridge){s.bridge=1;s.flagRolls=0;s.ld=Math.max(0,(s.crew1105??8)-3);return 0}
 if(c<=10&&!s.collapse&&s.shields){s.collapse=1;s.shields=0;return 0}
 return c===12?roll():Math.ceil(roll()/2)
}
// XR Appendix 5. Resolve a queue, never recursively explode the same ship
// twice. Only the shared dice stream, never display frames, move this state.
function debris66(B,s,n){
 for(let i=0;i<n;i++){const a=2*Math.PI*i/n,d=n===1?radius(s)+.025:i?.17:0;
  (B.blasts??=[]).push({x:s.x+d*Math.cos(a),z:s.z+d*Math.sin(a),age:0})}
}
const fouled66=(B,s)=>(B.blasts||[]).some(b=>dist(b,s)<radius(s)+.09)
function drift66(B){
 for(const s of B.ships)if(s.hulk){const d=(B.dice()+B.dice()+B.dice()+B.dice())*.1;
  const p={x:s.x-Math.sin(s.yaw)*d,z:s.z-Math.cos(s.yaw)*d};
  if(Math.abs(p.x)>6||Math.abs(p.z)>4||through(B,s,p)){s.hulk=0;continue}
  Object.assign(s,p);debris66(B,s,1);s.burn66=s.hulk===2
 }
}
function wrecks66(B,fallen){
 const dice=B.dice,queue=fallen.filter(s=>!s.escort&&!s.fled);let blasts=0;
 for(const s of B.ships)if(s.burn66&&s.hulk){s.burn66=false;queue.push(s)}
 for(const s of queue){
  const v=dice()+dice();if(v<=8){s.hulk=v<=6?1:2;continue}
  s.hulk=0;blasts++;const r=(dice()+dice()+dice())*.1,n=v===12?s.max:Math.ceil(s.max/2);debris66(B,s,n);
  for(const field of ['waves','mines'])B[field]=B[field].filter(m=>{
    if(dist(m,s)>r)return true;
    if(m.tag){const i=localThings.indexOf(m.tag);if(i>=0)localThings.splice(i,1);destroy(m.tag)}
    if(m.body){m.hit=true;m.left=.45;B.sparks.push(m)}return false
  });
  for(const t of B.ships)if(t.hp&&dist(s,t)<=r){let hits=0;for(let i=0;i<n;i++)if(dice()>=4)hits++;
   const stop=block106(B,t,s,hits);hits-=stop;
   let damage=0;for(let i=0;i<hits;i++)if(!t.brace54||dice()<4){damage++;if(!t.escort&&dice()===6)damage+=critical63(t,dice()+dice(),dice)}
   t.hp=Math.max(0,t.hp-damage);if(!t.hp&&!t.escort)queue.push(t)
  }
 }
 return blasts
}
function deckCriticals(B,s){
 if(!s.hp||s.escort)return 0
 const roll=()=>B.dice(),check=()=>roll()===6?critical63(s,roll()+roll(),roll):0
 const fix=()=>{let k=repairs63.find(k=>s[k]);if(!k)return
  for(let i=0;i<Math.ceil((s.hp-s.pending)/(fouled66(B,s)?2:1))+Number(!!s.mech1279)&&k;i++)if(roll()===6){s[k]--;k=repairs63.find(key=>s[key])}}
 const raw=s.pending,ordinary=raw-(s.raidLoss73||0);s.raidLoss73=0
 // As on the shared table, old damage gets an extra repair pass.
 const newRaid=s.newRaid80||{};s.newRaid80=null
 for(const k in newRaid)s[k]-=newRaid[k]
 s.pending=0;fix();const old=s.fire||0;s.pending=raw
 for(const k in newRaid)s[k]+=newRaid[k]
 for(let i=0;i<ordinary;i++)s.pending+=check()
 for(let i=0;i<old&&s.pending<s.hp;i++)s.pending+=1+check()
 fix();const fires=s.fire||0
 for(let i=0;i<fires&&s.pending<s.hp;i++)s.pending+=1+check()
 return s.pending-raw
}
// One sweep per locked phase. Movement sweeps the two ship legs against
// stationary markers. In flight, salvo/salvo contacts use relative velocity.
const title=m=>!m.n?'×':m.patrol95?'CAP '+m.n:m.hawk1280?(m.raid?'TH Raid ':'TH Bomb ')+m.n:m.f?'F'+m.f+' B'+(m.n-m.f):(m.raid?'A':m.bomb?'B':'T')+m.n
function strip(m,n){m.n=Math.max(0,m.n-n);m.f=Math.max(0,(m.f||0)-n)}
function boats1064(s){return s.cls!=='mars'&&s.cls!=='dictator'}
function launchWave(B,s,t,w,n,mix,raid=false,group=[s]){
 const {team,x,z}=s,bomb=!!w.bays,d=dist(s,t)||1,speed=bomb&&s.marine1279?2:raid?3:bomb?2:(w.speed||30)/10
 const body=spawn({label:true,glowball:3,at:[1,x,.32,z],size:bomb?[.19,.06,.11]:[.065,.065,.28],rotation:[0,Math.atan2(x-t.x,z-t.z),0],color:team?[.76,.23,25]:[.82,.19,208]})
 const tag=spawn({label:true,at:[1,x,.48,z],style:`font:bold 14px monospace;color:${team?'#ffac92':'#91e5ff'};background:#100d19df;pointer-events:none;`,text:''})
 localThings.push(body,tag)
 const immune=new Set(group)
 if(!bomb)for(const a of (group.length>1?immune:group))for(const b of B.ships)if(b.hp&&b.team===team&&dist(a,b)<=radius(a)+radius(b)+.001)immune.add(b)
 B.waves.push({hawk1280:bomb&&!!s.marine1279,group,immune,raid,body,tag,x,z,team,n,f:mix?Math.floor(n/2):0,bomb,id:++B.mineId,source:s,target:t,w,born:turn,dx:(t.x-x)*speed/d,dz:(t.z-z)*speed/d,met:new Set()})
}
// Time of first entry, or >1. Marker footprints approximated as discs.
function entry(x,z,u,v){
 const c=x*x+z*z-1,a=u*u+v*v,b=x*u+z*v,k=b*b-a*c
 return c<=1e-7?0:b>=0||k<0?2:(-b-Math.sqrt(k))/a
}
function fighters1280(m){return m.hawk1280?m.n:m.f||0}
function dogfight1280(B,m,n){
 if(!m.hawk1280){strip(m,n);return}
 if(m.save1280!==turn){m.save1280=turn;m.spent1280=0}
 const fresh=Math.max(0,m.n-m.spent1280);let held=0
 for(let i=0;i<Math.min(fresh,n);i++)if(B.dice()>=4)held++
 strip(m,n-held);m.spent1280=Math.max(0,m.spent1280-Math.max(0,n-fresh))+held
 if(held)m.stall1280=turn
}
function sweep(h,B,moving,attack,active,mineHit){
 if(!moving&&active.stall1280===turn)return
 const events=[],waves=B.waves
 for(const m of moving?[...waves,...B.mines]:[active]){
  const mine=!m.w
  if(mine){m.n=1;m.met=new Set()}
  if(moving){m.last=m.met;m.met=new Set()}
  else if(m.bomb){
   if(m.patrol95&&!m.target.hp){m.target=B.ships.find(s=>s.hp&&s.team===m.team);if(!m.target){m.n=0;continue}}
   if(!m.target.hp)m.target=B.ships.filter(t=>t.hp&&t.team!==m.team).sort((a,b)=>dist(a,m)-dist(b,m))[0]
   if(!m.target){m.n=0;continue}
   const k=Math.min(1,(m.hawk1280?2:m.raid||m.patrol95?3:2)/(dist(m,m.target)||1));m.dx=(m.target.x-m.x)*k;m.dz=(m.target.z-m.z)*k
  }
  m.stop=1
  const {x,z,dx,dz}=m,r=m.bomb||mine?.1:.125
  if(!moving){
   for(const b of B.blasts||[]){const a=r+.09,f=entry((x-b.x)/a,(z-b.z)/a,dx/a,dz/a);if(f<=1)events.push({m,f,blast:true})}
   for(const a of B.terrain){const w=a.a+r,l=a.b+r,[xx,zz]=local1254(a,x-a.x,z-a.z),[vx,vz]=local1254(a,dx,dz),f=entry(xx/w,zz/l,vx/w,vz/l);if(f<=1)events.push({m,f,rock:true})}
   if(!m.bomb){
    const f=Math.min(dx?((dx>0?6:-6)-x)/dx:2,dz?((dz>0?4:-4)-z)/dz:2)
    if(f<=1)events.push({m,f,exit:true})
   }
   for(const q of waves)if(q!==m&&q.n&&(!m.bomb&&!q.bomb||m.bomb!==q.bomb&&(fighters1280(m)||fighters1280(q))||q.team!==m.team&&(fighters1280(m)||fighters1280(q)))){
     const a=r+(q.bomb?.1:.125),f=entry((x-q.x)/a,(z-q.z)/a,dx/a,dz/a)
     if(f<=1)events.push({m,q,f})
   }
   if(fighters1280(m))for(const q of B.mines)if(q.team!==m.team){const f=entry((x-q.x)*5,(z-q.z)*5,dx*5,dz*5);if(f<=1)events.push({m,q,f,field:true})}
  }
  for(const t of B.ships)if(t.hp){
   const a=radius(t)+r
   if(mine?t.team===m.team:m.patrol95?t!==m.target:m.bomb?t.team===m.team:m.born===turn&&(m.immune.has(t)||m.group.some(a=>!h.arcs(m.w).includes(arc(h,a,t)))))continue
   if(!mine&&moving&&m.last.has(t)&&dist(t,m)<=a+.00001){m.met.add(t);continue}
   if(m.met.has(t)&&dist(t,m)<=a+.00001)continue
   let f,pose=t
   if(moving){
    if(!acts1397(B,t.team))continue
    const p=course(t,get1407(B.books[t.team].online,'orders',index1397(B)*5+t.j)&7),v=p.pivotAt
    const leg=(i,j)=>entry((i.x-x)/a,(i.z-z)/a,(j.x-i.x)/a,(j.z-i.z)/a)
    const path=p.second257?[t,v,p.second257,p]:[t,v,p]
    let walked=0,total=0;for(let l=1;l<path.length;l++)total+=dist(path[l-1],path[l])
    f=2
    for(let l=1;l<path.length;l++){
     const i=path[l-1],j=path[l],k=leg(i,j),d=dist(i,j)
     if(k<=1){f=(walked+d*k)/(total||1);pose={x:i.x+(j.x-i.x)*k,z:i.z+(j.z-i.z)*k,yaw:l===1?t.yaw:l===path.length-1?p.yaw:Math.atan2(i.x-j.x,i.z-j.z)};break}
     walked+=d
    }
   }else f=entry((x-t.x)/a,(z-t.z)/a,dx/a,dz/a)
   if(f<=1)events.push({m,f,t,pose})
  }
 }
 events.sort((a,b)=>Math.round(a.f*1e7)-Math.round(b.f*1e7))
 for(const {m,f,q,t,pose,rock,exit,field,blast} of events){
  if(!m.n||q&&!field&&!q.n||!moving&&m.stall1280===turn)continue
  if(blast){if(!m.test95){m.test95=true;if(B.dice()===6)m.n=0}continue}
  if(field){if(fighters1280(m)&&B.mines.includes(q)){dogfight1280(B,m,1);if(m.stall1280===turn)m.stop=f;B.mines.splice(B.mines.indexOf(q),1);q.left=.55;B.sparks.push(q)}continue}
  if(!m.w){m.n=0;m.hit=mineHit(m,t,pose);continue}
  if(m.patrol95&&t){t.cap=(t.cap||0)+m.n;m.n=0;continue}
  if(rock&&m.bomb){for(let i=m.n;i;i--)if(B.dice()===6)strip(m,1)}
  else if(rock||exit)m.n=0
  else if(q){
   if(!m.bomb&&!q.bomb)m.n=q.n=0
   else if(m.bomb&&q.bomb){const n=Math.min(m.n,q.n,Math.max(fighters1280(m),fighters1280(q)));dogfight1280(B,m,n);dogfight1280(B,q,n)}
   else{const fighter=m.bomb?m:q;if(fighters1280(fighter)){dogfight1280(B,fighter,1);(m.bomb?q:m).n=0}}
   if(!q.n)q.hit=true
  }
  else{
   m.met.add(t)
   const point=moving?m:{x:m.x+m.dx*f,z:m.z+m.dz*f}
   attack(m,t,arc(h,pose,point))
  }
  if(m.stall1280===turn)m.stop=f
  if(!m.n){m.stop=f;m.hit=!exit}
 }
 if(!moving){active.x+=active.dx*active.stop;active.z+=active.dz*active.stop;active.test95=false}
 if(moving)B.mines=B.mines.filter(m=>{if(m.n)return true;m.left=.55;B.sparks.push(m);return false})
 if(waves.some(m=>!m.n))snapshot(B,moving?'Crossing fire':'Flight paths')
 B.waves=waves.filter(m=>{
  if(m.n)return true
  localThings.splice(localThings.indexOf(m.tag),1);destroy(m.tag);m.left=.55;B.sparks.push(m);return false
 })
}
// One direct-fire priority test per unit. Failing redirects that weapon to its own nearest target.
function pick67(h,B,s,targets,w,checks){
 const legal=targets.filter(q=>!q.hulk&&q.hp>0&&bears(h,s,q,w)&&!through(B,s,q)&&(!w.nova||dist(s,q)>=3.25&&dist(s,q)<=14.75&&!B.ships.some(a=>a.hp&&a.team===s.team&&dist(a,q)<radius(a)+.25)));if(!legal.length)return null;
 const target=legal[0];if(w.nova||legal.length===1)return target;
 let near=target;for(const q of legal)if(dist(s,q)<dist(s,near)-.000001)near=q;
 if(near.j===target.j)return target;
 const u=B.units[s.team][s.j];
 if(!checks.has(u))checks.set(u,B.dice()+B.dice()<=leadership(u));
 return checks.get(u)?target:near;
}
function column67(B,s,t,facing,d){
 const base=facing==='wave'?4:t.still67?3:Number(!!t.escort)+(facing==='front'?0:facing==='rear'?1:2);
 const dx=t.x-s.x,dz=t.z-s.z;
 const shift=!s.ups?.includes('pierce')&&(B.blasts||[]).some(b=>{if(dist(b,s)<=radius(s)+.07001||facing!=='wave'&&dist(b,t)<=radius(t)+.07001)return true;const k=Math.max(0,Math.min(1,((b.x-s.x)*dx+(b.z-s.z)*dz)/(dx*dx+dz*dz||1)));return Math.hypot(s.x+dx*k-b.x,s.z+dz*k-b.z)<=.07});
 return Math.min(4,Math.max(0,base+(d>30?1:d<=15?-1:0)+Number(shift)));
}
function salvage75(B){if(B.clash1271||B.beacons1278)return 0;
 const present=[0,1].map(i=>B.ships.some(s=>s.team===i&&s.hp>0));if(present[0]===present[1])return 0;
 const n=B.ships.reduce((p,s)=>p+(s.hulk&&!s.hp&&!s.fled?fractionVP(s.points-(s.officerCost79||0),2):0),0);
 B.score[present[0]?0:1]+=n;return n
}
function nova122(B,s,t,hits,rolls){
 if(reduced(s)||s.hp<=s.max/2)return;
 const d=Math.round(dist(s,t)*10),dice=B.dice,roll=dice();let x=t.x,z=t.z;
 if(rolls[s.team].length<7)rolls[s.team].push(roll);
 if(roll<5){let r=dice();if(d>45)r+=dice();if(d>60)r+=dice();const a=((dice()-1)*6+dice()-1)*Math.PI/18;x+=Math.cos(a)*r*.1;z+=Math.sin(a)*r*.1}
 let struck=false;
 for(const m of B.waves||[])if(!m.bomb&&Math.hypot(m.x-x,m.z-z)<.36){m.n=0;m.f=0;m.stop=0}
 for(const q of B.ships)if(q.hp){const edge=Math.hypot(q.x-x,q.z-z)-radius(q);if(edge>=.25)continue;struck=true;
 const n=edge<.06?dice():1,stop=block106(B,q,s,n);q.pending+=n-stop;hits[1-q.team]+=n-stop}
 if(!struck)(B.blasts??=[]).push({x,z,age:0});
 B.shots.push({s,t:{x,z},delay:B.shots.length*.048});
}
// Keep existing wings unless a new launch actually requires a recall.
function space95(B,team,n){
 let free=0
 for(const s of B.ships)if(s.team===team&&s.hp){free-=s.cap||0;for(const w of s.weapons)if(w.bays)free+=deckPower(s,w)}
 for(const m of B.waves)if(m.team===team&&m.bomb)free-=m.n
 for(const m of [...B.waves])if(free<n&&m.team===team&&m.bomb&&m.born!==turn){const count=Math.min(n-free,m.n);strip(m,count);free+=count;if(!m.n){for(const part of [m.body,m.tag]){destroy(part);localThings.splice(localThings.indexOf(part),1)}B.waves.splice(B.waves.indexOf(m),1)}}
 for(const s of B.ships)if(free<n&&s.team===team&&s.cap){const count=Math.min(n-free,s.cap);s.cap-=count;free+=count}
 return Math.max(0,Math.min(n,free))
}
function wave98(h,B,s,w,old,second=false,checks=new Map(),target=null){
 const options=old.filter(q=>q.team!==s.team&&(B.waves.includes(q)&&q.n>0||B.mines.includes(q))&&bears(h,s,q,w)&&!through(B,s,q)).sort((a,b)=>dist(s,a)-dist(s,b));let t=options[0];if(!t)return false;
 if(target&&!options.includes(target))return false;
 if(target&&target!==t||second&&options[1]){const u=B.units[s.team][s.j];if(!checks.has(u))checks.set(u,B.dice()+B.dice()<=leadership(u));if(checks.get(u))t=target||options[1]}
 let n=w.zz70?gun1316(B,s,w,turn,true):w.fpD?gun1316(B,s,w):strength1319(w,dist(s,t))||w.lance;if(s.hp<=s.max/2)n=Math.ceil(n/2);if(reduced(s))n=Math.ceil(n/2);
 if(w.fp)n=h.dice(n,column67(B,s,t,'wave',dist(s,t)*10));
 let hit=false;for(let i=0;i<n;i++){const threshold=w.bomb?4:6;let r=B.dice();if(s.lock54&&r<threshold)r=B.dice();if(r>=threshold)hit=true}
 B.shots.push({s,t:{x:t.x,z:t.z},delay:B.shots.length*.048});
 if(hit){const list=B.waves.includes(t)?B.waves:B.mines;list.splice(list.indexOf(t),1);for(const part of [t.body,t.tag])if(part){const i=localThings.indexOf(part);if(i>=0)localThings.splice(i,1);destroy(part)}}return true
}
function block106(B,t,from,n){
 const marks=B.blasts??=[],r=radius(t)+.07;
 let guard=t.hp<=t.max/2?Math.ceil(t.shields/2):t.shields;
 for(const b of marks)if(dist(b,t)<=r+.00001)guard--;
 const stop=Math.max(0,Math.min(n,guard));
 for(let k=0;k<stop;k++){let pick,best=3;for(let j=0;j<48;j++){
 const a=Math.atan2(from.z-t.z,from.x-t.x)+(j%2?1:-1)*Math.ceil(j/2)*Math.PI/24,b={x:t.x+r*Math.cos(a),z:t.z+r*Math.sin(a)};
 const cost=Number(marks.some(m=>dist(m,b)<.14))+2*Number(B.ships.some(s=>s!==t&&s.hp&&dist(s,t)>radius(s)+radius(t)+.001&&dist(s,b)<radius(s)+.07));if(cost<best){pick=b;best=cost;if(!cost)break}}
 marks.push(pick)}return stop
}
function free208(B){return (B.blasts||[]).filter(m=>!B.ships.some(t=>(t.hp||t.hulk)&&dist(m,t)<=radius(t)+.07001))}
function clear106(B){const dice=[B.dice(),B.dice()],free=free208(B)
 if(B.manual208&&free.length&&round1397(B)+1<limit1407(B.books[0].online)&&[0,1].every(i=>B.ships.some(s=>s.team===i&&s.hp))){B.clear208={dice,free,step:0,at:7*round1397(B),picked:[]};return ' · Blast clearance'}
 const remove=free.slice(0,dice[0]+dice[1]);B.blasts=(B.blasts||[]).filter(b=>!remove.includes(b));return ` · Blast ${dice.join('+')}: ${remove.length} cleared`}
function settle208(B){const q=B.clear208;if(!q)return
 while(q.step<2&&q.free.length){const side=clearingSide(q),book=B.books[side].online;if(!book)return
 const n=Math.min(q.free.length,q.dice[side]),base=q.at
 if(!get1407(book,'sweep208',base)&&book.count<=turn)return
 const chosen=[];for(let j=0;j<n;j++){const m=q.free[(get1407(book,'sweep208',base+1+j)||0)-1];if(m&&!chosen.includes(m))chosen.push(m)}
 for(const m of q.free)if(chosen.length<n&&!chosen.includes(m))chosen.push(m)
 B.blasts=B.blasts.filter(m=>!chosen.includes(m));q.free=q.free.filter(m=>!chosen.includes(m));q.step++;q.picked=[];B.log+=' · D6 '+q.dice[side]+': '+n+' cleared'
 }
 B.clear208=null
}
// Partial picks are not orders. Only this captain reads their own draft.
function markerDraft208(q,r,side,n,save){
 if(!r||!r.salt||!r.foe||r.side!==side||clearingSide(q)!==side)return
 const head=[r.salt,r.foe,side,q.at,q.step,q.free.length,n]
 if(save){r.draft208=q.picked.length&&q.picked.length<n?[...head,...q.picked]:[];return}
 const a=r.draft208
 if(!a||a.length<=head.length||a.length>=head.length+n||head.some((v,i)=>a[i]!==v))return
 const picks=Array.from(a).slice(head.length)
 if(new Set(picks).size===picks.length&&picks.every(i=>Number.isInteger(i)&&i>=0&&i<q.free.length))q.picked=picks
}
function prompt208(h,B,mid,bot){const q=B.clear208,arr=B.labels208??=[]
 if(!q||B.end)return false
 const side=clearingSide(q),own=side===B.side,n=Math.min(q.dice[side],q.free.length)
 if(own&&q.restored208!==q.step){q.restored208=q.step;markerDraft208(q,logbook(),side,n,false)}
 const left=n-q.picked.length
 const per=Math.min(7,Math.max(3,Math.floor((canvas.safeArea[2]-100)/36))),pages=Math.ceil(q.free.length/per)
 if(q.pageStep!==q.step){q.pageStep=q.step;q.page=0}
 q.page=Math.min(q.page,pages-1)
 box('blast208',`END PHASE · D6 ${q.dice[side]}\n`+(own?'Tap '+left+' numbered blast marker'+(left===1?'':'s'):'Rival choosing markers'),mid+bot(own?100:62)+'width:245px;')
 if(!own)return true
 let pick=-1,undo=-1
 const start=q.page*per,count=Math.min(per,q.free.length-start),span=(pages>1?per:count)*36+(pages>1?58:0)
 const pos=(j,w)=>bot(60)+`left:calc(50% + ${j*36-span/2}px);width:${w}px;height:36px;`
 for(let j=0;j<count;j++){
  const i=start+j,done=q.picked.includes(i)
  if(box('marker208_'+j,done?'✓':String(i+1),pos(j,34),true,done?ice:gold,'font:bold 14px Georgia;padding:0;')){if(done)undo=i;else pick=i}
 }
 if(pages>1&&box('more208',`${q.page+1}/${pages} ›`,pos(per,58),true,ice,'font:bold 14px Georgia;padding:0;'))q.page=(q.page+1)%pages
 q.free.forEach((m,i)=>{if(q.picked.includes(i))return;let t=arr[i];if(!t||!t.press){t=arr[i]=spawn({label:true,press:{},text:String(i+1),at:[1,0,-30,0],style:'font:bold 18px Georgia;color:#ffe38e;background:#21172b;border:2px solid #fdb443;border-radius:50%;padding:5px;'});localThings.push(t)}t.at.x=m.x;t.at.y=.11;t.at.z=m.z;if(t.press.released)pick=i})
 if(undo>=0){q.picked.splice(q.picked.indexOf(undo),1);markerDraft208(q,logbook(),side,n,true);h.play('click',.6);return true}
 const p=h.tap186;if(p&&pick<0){let best=pointer.touch?.39:.24;q.free.forEach((m,i)=>{const d=Math.hypot(m.x-p[0],m.z-p[1]);if(!q.picked.includes(i)&&d<best){best=d;pick=i}})}
 if(pick>=0){q.picked.push(pick);arr[pick].at.y=-30;markerDraft208(q,logbook(),side,n,true);h.play('click',.6)}
 if(box('auto208','AUTO REMOVE',mid+bot(12)+'width:245px;',true)||h.homeKey185?.('go')||q.picked.length===n){for(let j=0;j<6;j++)put1407(seat.online,'sweep208',q.at+1+j,(q.picked[j]??-1)+1);put1407(seat.online,'sweep208',q.at,1);record(B);const r=logbook();if(r)r.draft208=[]}return true
}
// Stable IDs, captured before crossings so a lost wing never passes its order to the next.
// Store an attached fighter selection as a sentinel
// behind the wing IDs at movement lock. Release before the escort moves.
function detach271(B){
 for(const team of [0,1])for(let j=0;j<B.units[team].length;j++){
  if(!acts1397(B,team))continue
  const book=B.books[team].online,k=get1407(book,'orders',index1397(B)*5+j)>>>8
  const ids=B.wing259[team][j];if(!ids)continue
  const d=(ids.length<15&&get1407(book,'air276',(round1397(B)*5+j)*15+ids.length))||(k>>4===ids.length+1?k%16:0)
  const s=B.units[team][j].find(t=>t.hp&&t.cap>0);if(!s)continue
  if(d===6){s.cap--;continue}
  if(d<8||d>12)continue
  const a=B.units[team][d-8]?.find(t=>t.hp);if(!a||a===s)continue
  s.cap--;launchWave(B,s,a,{bays:1},1,false);const m=B.waves.at(-1);m.f=1;m.patrol95=true
 }
}
function direct259(B){
 for(const team of [0,1])for(let j=0;j<B.units[team].length;j++){
  if(!acts1397(B,team))continue
  const book=B.books[team].online,at=(round1397(B)*5+j)*15
  const commands=[get1407(book,'orders',(index1397(B)-1)*5+j)>>>8]
  for(let i=0;i<15;i++)if(get1407(book,'air276',at+i))commands.push((i+1)*16+book.air276[at+i])
  for(const key of commands){
  if(!key)continue
  const verb=key%16,id=B.wing259?.[team]?.[j]?.[(key>>4)-1]
  for(const m of [...B.waves])if(m.team===team&&m.bomb&&m.source?.j===j&&(key<16||id===m.id)){
   if(verb===6){B.waves.splice(B.waves.indexOf(m),1);for(const t of [m.body,m.tag]){const i=localThings.indexOf(t);if(i>=0)localThings.splice(i,1);destroy(t)}}
   else if(verb>=1&&verb<=5&&!m.patrol95){const t=B.units[1-team][verb-1]?.find(s=>s.hp);if(t)m.target=t}
   else if(verb>=8&&verb<=12&&m.patrol95){const t=B.units[team][verb-8]?.find(s=>s.hp);if(t)m.target=t}
  }
  for(const s of B.units[team][j])if(s.cap){
   if(key===6)s.cap=0
   if(key>=8&&key<=12&&s.hp){const ally=B.units[team][key-8]?.find(t=>t.hp);if(!ally||ally.j===j)continue
    launchWave(B,s,ally,{bays:s.cap},s.cap,false);const m=B.waves.at(-1);m.f=s.cap;m.patrol95=true;s.cap=0
   }
  }
 }
}
}
// Stable per system; opening the picker cannot advance the combat dice stream.
function gun1316(B,s,w,phase=turn,fire=false){
 if(!w.fpD&&!w.zz70)return w.fp||w.lance
 const [count,sides,bonus]=w.zz70?[1,6,0]:w.fpD
 let seed=Math.imul(B.books[0].online.salt,1597334677)^Math.imul(B.books[1].online.salt,3812015801)^Math.imul((phase>>1)+1,2246822519)^Math.imul(B.ships.indexOf(s)+1,3266489917)^Math.imul(s.weapons.indexOf(w)+1,668265263),fp=bonus
 for(let i=0;i<count;i++){
 seed=seed+0x9e3779b9|0;let z=Math.imul(seed^(seed>>>16),0x21f0aaad);z=Math.imul(z^(z>>>15),0x735a2d97);fp+=1+Math.floor(((z^(z>>>15))>>>0)*sides/4294967296)
 }
 if(w.zz70){
  if(fire&&fp===1&&s.back1318!==phase){
   s.back1318=phase
   const d=radius(s)+.0665
   ;(B.blasts??=[]).push({x:s.x+d*Math.sin(s.yaw),z:s.z+d*Math.cos(s.yaw),age:0})
  }
  return (w.zzBase73||1)+Math.ceil(fp/2)
 }
 return Math.max(0,fp)
}
function strength1319(w,d){return w.fpNear&&d<1.5?w.fpNear:w.fp}
function move1321(r,i,d){
 const p=r.points||r.p,from=0
 if(i===from||(d>0?!p[from]:!p[i]))return
 p[i]+=d;p[from]-=d
 if(!r.ratings)return
 const total=Math.min(...r.ratings.filter((_,j)=>p[j])),dest=d>0?i:from
 let delta=total-p.reduce((a,b)=>a+b,0)
 if(delta>0)p[dest]+=delta
 while(delta<0){
  let j=from
  if(p[j]<=Number(j===dest))for(let k=0;k<p.length;k++)if(p[k]-Number(k===dest)>p[j]-Number(j===dest))j=k
  p[j]--;delta++
 }
 if(r.points)r.total=total;else r.n=total
}
function donor1322(r,i){
 if(!i||!r.ratings)return
 const p=r.points||r.p
 if(!p[i])return
 for(const a of [p,r.targets,r.ratings]){const v=a[i];a[i]=a[0];a[0]=v}
}
function options1312(h,B,group){
 const rows=[]
 for(const s of group)if(s.hp)for(const w of s.weapons){
 if(!(w.fp||w.lance)||w.nova||w.bays||w.torp||offline63(s,w))continue
 
 const targets=B.ships.filter(q=>q.team!==s.team&&q.hp&&!q.hulk&&bears(h,s,q,w)&&!through(B,s,q)).sort((a,b)=>dist(s,a)-dist(s,b))
 if(targets.length<2)continue
 const raw=w.fpD||w.zz70?gun1316(B,s,w):w.fp||w.lance
 const adjusted=v=>{if(s.hp<=s.max/2)v=Math.ceil(v/2);return reduced(s)?Math.ceil(v/2):v}
 if(w.fpNear){
  const ratings=targets.map(t=>adjusted(strength1319(w,dist(s,t)))),n=ratings[0]
  if(ratings[1]>=2)rows.push({s,w,n,targets,ratings,full:n,band:'15+ cm: FP '+adjusted(w.fp)})
 }else if(adjusted(raw)>=2)rows.push({s,w,n:adjusted(raw),targets})
 }
 return rows
}
function pack1312(B,r){return r.targets.flatMap((t,i)=>r.p[i]?[((B.ships.indexOf(r.s)+1)<<24 | (r.s.weapons.indexOf(r.w)+1)<<16 | (B.ships.indexOf(t)+1)<<8 | r.p[i])>>>0]:[])}
function read1312(h,B,group,data,at,checks){
 const key=data?.[at];if(!key)return null
 const r=options1312(h,B,group).find(({s,w,targets})=>targets.includes(B.ships[((key>>>8)&255)-1])&&s===B.ships[(key>>>24)-1]&&w===s.weapons[((key>>>16)&255)-1]);if(!r)return null
 const parts=new Map();let sum=0
 for(let i=0;i<6&&data[at+i];i++){const v=data[at+i],q=B.ships[((v>>>8)&255)-1],n=v&255;if(v>>>16!==key>>>16||!n||!r.targets.includes(q)||parts.has(q))return null;parts.set(q,n);sum+=n}
 if(r.ratings)r.n=Math.min(...r.ratings.filter((_,i)=>parts.has(r.targets[i])))
 if(parts.size<2||sum!==r.n)return null
 if(!checks.has(group))checks.set(group,B.dice()+B.dice()<=leadership(group))
 const passed=checks.get(group);return {...r,passed,parts:passed?parts:new Map([[r.fallback||r.targets[0],r.full||r.n]])}
}
function combined1313(h,B,group,book,k,checks){
 const data=[]
 for(let i=0;i<24;i++){const v=i<6?get1407(book,'split1312',k*6+i):get1407(book,'more1313',k*18+i-6);if(!v)break;data.push(v)}
 if(!data.length)return []
 const out=[],seen=new Set(),probe=new Map([[group,true]])
 for(let i=0;i<data.length;){let j=i+1;while(j<data.length&&(data[j]>>>16)===(data[i]>>>16))j++
 const r=read1312(h,B,group,data.slice(i,j),0,probe)
 if(j-i>6||!r||seen.has(r.w))return []
 seen.add(r.w);out.push(r);i=j}
 const test=checks.has(group)?null:B.dice()+B.dice(),ld=leadership(group)
 if(test!==null)checks.set(group,test<=ld)
 for(const r of out){r.test=test;r.ld=ld;r.hits=0;r.blocked=0;r.saved=0}
 for(const r of out)if(!checks.get(group)){r.passed=false;r.parts=new Map([[r.fallback||r.targets[0],r.full||r.n]])}
 return out
}
function draw1312(B){
 const inset=canvas.safeArea||[0,0,canvas.width,canvas.height],reserve=seat.online.untimed?0:36
 const safe=[inset[0],inset[1]+reserve,inset[2],inset[3]-reserve]
 const e=B.edit1312,r=e.rows[e.i],w=Math.min(340,canvas.width-68),l=(canvas.width-w)/2-12,d=Math.min(47,(safe[3]-8)/7),top=safe[1]+(safe[3]-7*d)/2
 const btn=(id,msg,i,x=0,width=1,c=ice)=>box('split1312'+id,msg,`left:${l+w*x}px;width:${w*width-3}px;top:${top+i*d}px;height:${d-3}px;z-index:99;`,true,c,';font-size:12px;line-height:14px;padding:1px;display:flex;align-items:center;justify-content:center;')
 box('shade1312','', 'inset:0;background:#030813ed;z-index:98;',true)
 const active=e.rows.filter(a=>a.p.some((n,i)=>i&&n)),bad=active.find(a=>a.p.filter(Boolean).length<2),packed=active.flatMap(a=>pack1312(B,a))
 if(e.review){
 // Pack whole systems into the available height; never break an allocation across pages.
 const height=safe[3],width=Math.min(430,safe[2]-18,canvas.width-60),left=Math.max(6+safe[0],(canvas.width-width)/2-12),gap=5
 const sheets=[[]],maxBody=Math.max(106,height-148)
 let used=0
 for(const a of active){
  const parts=a.targets.flatMap((t,i)=>a.p[i]?[`${a.p[i]}  →  ${t.name}`]:[])
  const h=height<300?22+parts.length*14:34+parts.length*18
  if(used&&used+h+gap>maxBody){sheets.push([]);used=0}
  sheets[sheets.length-1].push({a,h,parts});used+=h+gap
 }
 e.k=Math.min(e.k,sheets.length-1)
 const rows=sheets[e.k],many=sheets.length>1,total=rows.reduce((n,q)=>n+q.h+gap,0)+139
 let y=safe[1]+Math.max(2,(height-total)/2)
 const cell=(key,text,h,color,button,style='',x=0,span=1)=>box('sheet1314'+key,text,`left:${left+width*x}px;width:${width*span-3}px;top:${y}px;height:${h}px;z-index:99`,button,color,`;font-size:12px;padding:3px 7px;line-height:${height<300?14:18}px;display:flex;align-items:center;justify-content:center;${style}`)
 if(cell('title',`REVIEW · ${active.length} SYSTEM${active.length===1?'':'S'} · ONE LD TEST`+(many?`\nPage ${e.k+1}/${sheets.length}  ›`:''),42,gold,true,';background:#10101e;border-color:#64506b')&&many){e.k=(e.k+1)%sheets.length;return}
 y+=47
 for(const {a,h,parts} of rows){
  const title=`${a.s.name} · ${a.w.name||'System'} · ${a.w.fp?'FP':'L'} ${a.n}   ›`
  if(cell('row'+e.rows.indexOf(a),title+'\n'+parts.join('\n'),h,ice,true,';background:linear-gradient(#223043,#101420);text-align:left;justify-content:flex-start;font-size:'+(title.length*6.6>width-16?10:12)+'px')){e.review=false;e.i=e.rows.indexOf(a);e.page=0;return}
  y+=h+gap
 }
 cell('hint','Tap a system to edit its split.\nFailed Ld: full strength at nearest.',42,gold,false,';background:none;border:none;box-shadow:none')
 y+=47
 if(cell('back','EDIT',42,ice,true,'',0,.32)){e.review=false;e.i=e.rows.indexOf(rows[0].a);e.page=0}
 if(cell('save','SET SPLIT · '+active.length,42,gold,true,';background:linear-gradient(#47342a,#291c19)',.32,.68)){if(standard1397(B)&&!B.queue1411.includes(chosen))B.queue1411.push(chosen);B.plans1312[chosen]=packed;B.edit1312=null}
 return
 }
 if(btn('system',`${r.s.name} · ${r.w.name||'System'} ${r.band||''}  ${e.i+1}/${e.rows.length} ›`,0,0,1,gold)){e.i=(e.i+1)%e.rows.length;e.page=0;return}
 const count=r.p.filter(Boolean).length
 if(btn('page',`${r.w.zz70?'Rolled Zzapp':r.w.fpD?'Rolled FP':r.w.fp?'FP':'Lance'} ${r.n} · ${r.targets[0].name} ${r.p[0]}\n${r.targets.length>4?'MORE ›':r.band?'Tap a ship with FP to take from it':'＋ takes from nearest'}`,1))e.page=(e.page+1)%Math.ceil((r.targets.length-1)/3)
 for(let j=0;j<3;j++){const i=e.page*3+j+1,t=r.targets[i];if(!t)break
 if(btn('q'+j,`${r.p[i]} · ${t.name} · ${r.ratings?(dist(r.s,t)*10).toFixed(1):Math.round(dist(r.s,t)*10)}cm`,2+j,0,.68)&&r.ratings){donor1322(r,i);return}
 if(btn('minus'+j,'−',2+j,.68,.16)&&r.p[i])move1321(r,i,-1)
 if(btn('plus'+j,'＋',2+j,.84,.16)&&r.p[0]&&(r.p[i]||count<6))move1321(r,i,1)
 }
 const valid=active.length&&!bad&&packed.length<=24
 if(btn('ld',bad?'Needs two ships · tap to fix':packed.length>24?'24 allocations max · reduce targets':active.length+' split · tap heading for next system',5,0,1,gold)&&bad){e.i=e.rows.indexOf(bad);e.page=0}
 if(btn('back','BACK',6,0,.24)){B.edit1312=null;return}
 if(btn('cancel','CLEAR ALL',6,.24,.32)){B.plans1312[chosen]=null;B.edit1312=null}
 if(btn('ok',valid?'REVIEW SPLIT':'NEED TWO SHIPS',6,.56,.44,gold)&&valid){e.review=true;e.k=0}
}
function resolve(h,B){
 const order=s=>{const o=get1407(B.books[s.team].online,'orders',index1397(B)*5+s.j);return !(turn%2)&&B.units[s.team][s.j].some(q=>flagshipRestricted(q,round1397(B)+1))?(o&7)|8:o}
 const dice=B.dice;const hits=[0,0],rolls=[[],[]];let launched=0
 for(const s of B.ships){if(s.hp>0&&!(turn%2))s.finish=-1;s.guard=s.hp<=s.max/2?Math.ceil(s.shields/2):s.shields;s.pending=0;s.hitKinds=null;s.splitSources=null;s.track=null;s.cap??=0}
 // CAP screens first. Mines and salvos share turret tracking; attacking craft do not.
 let stopped=0,massed=0,passes=0,contacts=0,mineHits=0
 const guns=q=>q.hp<=q.max/2?Math.ceil(q.turrets/2):q.turrets
 function flak(t,kind){
  if(t.track&&t.track!==kind)return 0
  const helpers=B.ships.filter(q=>q!==t&&q.team===t.team&&q.hp>q.max/2&&guns(q)&&(!q.track||q.track===kind)&&dist(q,t)<=radius(q)+radius(t)+.001).slice(0,3)
  t.track=kind;for(const q of helpers)q.track=kind
  massed+=helpers.length
  let kills=0;for(let i=0;i<guns(t)+helpers.length;i++)if(dice()>=4)kills++
  return kills
 }
 function contact(m,t,face){
  if(t.cap){const killed=m.bomb?Math.min(t.cap,m.n):1;let saved=0;if(t.marine1279){if(t.save1280!==turn){t.save1280=turn;t.used1280=0}
   const fresh=Math.max(0,t.cap-t.used1280);for(let i=0;i<Math.min(killed,fresh);i++)if(dice()>=4)saved++
   t.used1280=Math.max(0,t.used1280-Math.max(0,killed-fresh))+saved}
   t.cap-=killed-saved;stopped+=killed;dogfight1280(B,m,m.bomb?killed:m.n);if(!m.n||m.stall1280===turn)return}
  strip(m,flak(t,m.bomb?'craft':'salvo'))
  if(m.raid){t.raids70=(t.raids70||0)+m.n;m.n=0;return}
  const armor=m.bomb?Math.min(t.armor,t.armorRear??6,t.armorFront??6):face==='front'?(t.armorFront??t.armor):face==='rear'?(t.armorRear??t.armor):t.armor
  let n=m.n
  if(m.bomb){n=0;for(let i=0;i<m.n-m.f;i++)n+=i<m.f&&guns(t)?3:Math.max(0,dice()-guns(t));passes+=n;m.n=m.f=0}
  for(let i=0;i<n;i++)if(dice()>=armor){if(!m.bomb&&t.team===m.team&&m.team===B.side&&m.source!==t)medal('woops');tagLoss(t,m.team===t.team?-1:m.bomb?3:1,1);t.pending++;hits[1-t.team]++;if(!m.bomb)m.n--}
 }
 let detonations=0
 function mineHit(m,t,pose=t){
  contacts++
  if(t.cap){t.cap--;stopped++;return false}
  const facing=arc(h,pose,m),armor=facing==='front'?(t.armorFront??t.armor):facing==='rear'?(t.armorRear??t.armor):t.armor
  detonations++;const n=flak(t,'salvo')?4:8
  for(let i=0;i<n;i++)if(dice()>=armor){tagLoss(t,4,1);t.pending++;hits[m.team]++;mineHits++}
  return true
 }
 if(!(turn%2)){
  B.wing259=B.units.map((fleet,team)=>fleet.map((u,j)=>B.waves.filter(m=>m.bomb&&m.team===team&&m.source?.j===j).map(m=>m.id)))
  detach271(B)
  drift66(B)
  const checks=B.units.map((fleet,team)=>reload(B,schedule391(B,turn)?.seq.filter(a=>a.team===team).map(a=>fleet[a.j])||fleet,order))
  sweep(h,B,true,contact,null,mineHit)
  moveDuel(B,order,checks)
  // Both movement books are locked. Only alternate modes carry resolved movement damage to shared End.
  const old=B.ships.map(s=>s.hp),fallen=[]
  for(const s of B.ships){
   if(!s.hp){s.pending=0;continue}
   const n=s.impact||0;s.impact=0
   let loss=s.pending+n-(n?block106(B,s,s,n):0);s.pending=0
   if(s.brace54)loss-=braceHits(s,loss,dice)
   let extra=0;if(!s.escort)for(let i=0;i<loss;i++)if(dice()===6)extra+=critical63(s,dice()+dice(),dice)
   stageHull(B,s,loss+extra);if(!s.hp)fallen.push(s);else if((s.heldHull||0)<s.hp)s.finish=-1
  }
  if(fallen.length&&wrecks66(B,fallen))h.play('boom',.65)
  const lost=[0,0];let hurt=false
  B.ships.forEach((s,i)=>{if(!s.fled){lost[s.team]+=old[i]-s.hp+(s.heldHull||0);if(!s.escort&&s.hp&&s.hp<=s.max/2&&old[i]>s.max/2)hurt=true}})
  if(lost[0]+lost[1]){B.log+=` · hull ${B.ships.some(q=>q.heldHull)?'held to End':'lost'} ${lost.join(' : ')}`;if(seat.online.count===turn+1)h.play(hurt?'klaxon':'hit',.65)}
  if(B.sheet?.k==='rescue')scoreDuel1003(B)
  if(B.sheet?.k==='blockade'){scoreDuel1003(B);salvage75(B);if(!B.units[0].flat().some(s=>s.hp))verdict1003(B)}
  if(B.sheet?.k==='breaker'){scoreDuel1003(B);if(result1403(B).won||!B.units[0].flat().some(s=>s.hp))verdict1003(B)}
  else if(B.convoy){scoreDuel1003(B);salvage75(B);if(!count1400(B).live)verdict1003(B)}
  else if([0,1].some(team=>!B.ships.some(s=>s.team===team&&s.hp))){scoreDuel1003(B);salvage75(B);verdict1003(B)}
  return
 }
 direct259(B)
 const old98=[...B.waves,...B.mines],priority67=new Map(),before=B.waves.length,volleys=[],splits1312=new Map()
 for(let team=0;team<2;team++)if(acts1397(B,team))B.units[team].forEach((group,j)=>{for(const r of combined1313(h,B,group,B.books[team].online,round1397(B)*5+j,priority67))splits1312.set(r.w,r)})
 for(const s of (schedule391(B,turn)?.seq.flatMap(a=>B.units[a.team][a.j])||B.ships))if(s.hp){
 const code=order(s)&255,aim107id=order(s)>>>8,pick=(code&7)-1,cover=(code>>3)&7
 const targets=B.ships.filter(t=>t.hp&&t.team!==s.team).sort((a,b)=>Number(b.j===pick)-Number(a.j===pick)||dist(s,a)-dist(s,b))
 for(const w of s.weapons){
 if(offline63(s,w))continue
 if(w.mine||w.bays){
  const n=reduced(s)?Math.ceil(deckPower(s,w)/2):deckPower(s,w)
  if(!n||!w.loaded||(code&64))continue
  if(w.mine){launch(B,s,n);launched+=n;w.loaded=false;continue}
  if(cover&&cover<=5){
   const ally=B.units[s.team][cover-1]?.find(q=>q.hp&&dist(s,q)<=4)??s
   const k=space95(B,s.team,n);if(!k)continue
   if(dist(s,ally)<=radius(ally)+.1)ally.cap+=k
   else{launchWave(B,s,ally,w,k,false);const m=B.waves.at(-1);m.f=k;m.patrol95=true}
   w.loaded=false;continue
  }
 }
 if(w.torp&&(!w.loaded||(code&128)))continue
 if(w.torp||w.bays){
  const t=targets.find(q=>w.bays||dist(s,q)>.00001&&h.arcs(w).includes(arc(h,s,q)))
  if(!t)continue
  const raw=w.bays?deckPower(s,w):s.hp<=s.max/2?Math.ceil(w.torp/2):w.torp,n=reduced(s)?Math.ceil(raw/2):raw
  if(w.torp){volleys.push({s,t,w,n});w.loaded=false;continue}
  const slots=space95(B,s.team,n);if(!slots)continue
  launchWave(B,s,t,w,slots,!s.marine1279&&w.bays&&cover===6,s.marine1279?cover!==6:!!w.bays&&cover===7&&boats1064(s));w.loaded=false;continue
 }
 const plan1312=splits1312.get(w)
 if(!plan1312&&(pick===5||pick===6)&&!w.nova&&(w.fp||w.lance)&&wave98(h,B,s,w,old98,pick===6,priority67,aim107id?old98[aim107id-1]:null))continue
 for(const [t,share1312] of plan1312?plan1312.parts:[[pick67(h,B,s,targets,w,priority67),0]]){if(!t)continue
 const facing=arc(h,t,s),armor=facing==='front'?(t.armorFront??t.armor):facing==='rear'?(t.armorRear??t.armor):t.armor,d=dist(s,t)*10
 let n=w.zz70?gun1316(B,s,w,turn,true):w.lance||w.torp||w.bays||1,threshold=w.lance||w.bomb?4:armor
 const raw1316=w.fpD?gun1316(B,s,w):w.fpNear?strength1319(w,dist(s,t)):w.fp,fp=s.hp<=s.max/2?Math.ceil(raw1316/2):raw1316
 if(w.fp)n=h.dice(reduced(s)?Math.ceil(fp/2):fp,column67(B,s,t,facing,d))
 if(!w.fp&&s.hp<=s.max/2)n=Math.ceil(n/2)
 if(reduced(s)&&!w.fp)n=Math.ceil(n/2)
 if(share1312)n=w.fp?h.dice(share1312,column67(B,s,t,facing,d)):share1312
 if(w.nova){nova122(B,s,t,hits,rolls);continue}
 let damage=0;for(let i=0;i<n;i++){let r=dice();if(s.lock54&&!w.nova&&r<threshold)r=dice();if(rolls[s.team].length<7)rolls[s.team].push(r);if(r>=threshold)damage+=w.nova?dice():1}
 const stopped1312=w.torp||w.bays?0:block106(B,t,s,damage);damage-=stopped1312
 if(plan1312)traceSplit(t,plan1312,damage,stopped1312)
 tagLoss(t,w.torp?1:w.bays?3:0,damage);t.pending+=damage;hits[s.team]+=damage
 B.shots.push({s,t,delay:B.shots.length*.048})
 }}}
 // Locked orders: same squadron, same target, compatible initial run.
 for(const a of volleys){
  if(a.sent)continue
  const group=[a.s];let power=a.n,origin=a.s;a.sent=true
  for(let j=0;j<group.length;j++)for(const b of volleys){
   if(b.sent||a.t!==b.t||b.s.team!==a.s.team||b.s.j!==a.s.j||group.includes(b.s)||b.w.arc!==a.w.arc||!!b.w.wide120!==!!a.w.wide120||b.w.speed!==a.w.speed)continue
   if(dist(group[j],b.s)>radius(group[j])+radius(b.s)+.001)continue
   const o=dist(b.s,a.t)>dist(origin,a.t)?b.s:origin,k=(a.w.speed||30)/10/dist(o,a.t),end={x:o.x+(a.t.x-o.x)*k,z:o.z+(a.t.z-o.z)*k}
   if([...group,b.s].some(s=>!h.arcs(a.w).includes(arc(h,s,end))))continue
   group.push(b.s);b.sent=true;power+=b.n;origin=o
  }
  launchWave(B,origin,a.t,a.w,power,false,false,group)
 }
 if(launched||before<B.waves.length){
  B.log=`Launch · ${B.waves.length-before} flights · ${launched} mines`
  snapshot(B,'Ordnance')
 }
 // Locked rounds have no active player. Rotate initiative by round, not local seat.
 const first=(turn>>1)&1
 for(const side of [first,1-first]){
  hunt(B,mineHit,side)
  for(const m of [...B.waves])if(m.n&&m.team===side)sweep(h,B,false,contact,m,mineHit)
  snapshot(B,'Flight · '+B.names[side])
 }
 // End phase: commit only once both fleets have fired, including fatally hit ships.
 let critical=0,saved=0
 for(const s of B.ships)if(s.brace54){const stop=braceHits(s,s.pending,dice);saved+=stop;s.pending-=stop;hits[1-s.team]=Math.max(0,hits[1-s.team]-stop)}
 let raids70=0
 for(const s of B.ships)if(s.raids70){
  for(let j=0;j<s.raids70;j++){
   const mod=Number(!!B.units[1-s.team][0]?.[0]?.marine1279)-Number(!!s.marine1279),need=s.escort?4:2
   let v=dice()+mod;if(v<need&&s.mech1279)v=dice()+mod;if(v<need)continue
   if(s.brace54&&dice()>=4){saved++;continue}
   raids70++;const before80=repairs63.map(k=>s[k]||0),harm=s.escort?1:critical63(s,v,dice);
   for(let i=0;i<repairs63.length;i++){const k=repairs63[i],delta=(s[k]||0)-before80[i];if(delta){s.newRaid80??={};s.newRaid80[k]=(s.newRaid80[k]||0)+delta}}
   tagLoss(s,2,harm);s.pending+=harm;s.raidLoss73=(s.raidLoss73||0)+harm;hits[1-s.team]+=harm
  }
  s.raids70=0
 }
 const healthy105=B.ships.filter(s=>!s.escort&&s.hp>s.max/2);B.score=[0,0];const fallen=[];for(const s of B.ships)if(s.hp)critical+=deckCriticals(B,s)
 markSharedEnd(B)
 for(const s of B.ships)if(s.hp){endHull(s);if(!s.hp)fallen.push(s)}
 const detonated=wrecks66(B,fallen);if(healthy105.some(s=>s.hp>0&&s.hp<=s.max/2)&&seat.online.count===turn+1)h.play("klaxon")
 scoreDuel1003(B)
 B.log=`End ${1+round1397(B)} · hull ${hits.join(' : ')} · CAP ${stopped}${saved?` · saved ${saved}`:''}`+(launched||contacts||B.mines.length?` · mines +${launched} / ${contacts} close / ${mineHits} hits`:` · ${B.waves.length} flying · bombs ${passes}`)+(critical?` · critical +${critical}`:'')
 if(!standard1397(B)||turn%4===3)B.log+=clear106(B);const salvage=salvage75(B);if(salvage)B.log+=` · salvage +${salvage} VP`
 if(raids70)B.log+=' · raids '+raids70
 const back1318=B.ships.filter(s=>s.back1318===turn).length;if(back1318)B.log+=' · Zzapp rear blasts '+back1318
 if(splits1312.size){
  const reports=new Map()
  for(const r of splits1312.values()){
   const group=B.units[r.s.team][r.s.j]
   if(!reports.has(group))reports.set(group,{r,hits:0,blocked:0,saved:0})
   const totals=reports.get(group);totals.hits+=r.hits;totals.blocked+=r.blocked;totals.saved+=r.saved
  }
  const lines=[...reports.values()].map(({r,hits,blocked,saved})=>`${r.s.team?'Violet':'Gold'} ${r.s.j+1} · Split Ld ${r.test??'–'}/${r.ld} ${r.passed?'passed':'failed → nearest'} · ${hits} hit${hits===1?'':'s'} before saves · shields ${blocked} · brace ${saved} · ${hits-saved} through`)
  B.splitPages=[...reports.values()].map(({r,hits,blocked,saved})=>`${r.s.team?'Violet':'Gold'} ${r.s.j+1} · Split ${r.test??'–'}/${r.ld} ${r.passed?'✓':'→ nearest'} · ${hits-saved} through`)
  B.splitPages.push(`End ${1+round1397(B)} · hull ${hits.join(' : ')} · CAP ${stopped}`)
  B.splitSince=time.now
  B.log=lines.join(' · ')+'   /   '+B.log
 }
 if(priority67.size)B.log+=' · Priority '+[...priority67.values()].filter(Boolean).length+'/'+priority67.size+' passed';
 if(detonated){B.log+=' · '+detonated+' drive blast'+(detonated===1?'':'s');h.play('boom',.65)}else if(detonations)h.play('hit',.6)
 if(B.sheet?.k==='breaker'&&result1403(B).won||B.beacons1278&&beaconWin(B.score)||(turn%(standard1397(B)?4:2)===(standard1397(B)?3:1)&&round1397(B)===(limit1407(B.books[0].online)-1))||(B.sheet?.k==='breaker'?!B.units[0].flat().some(q=>q.hp):B.convoy?!count1400(B).live:[0,1].some(i=>!B.ships.some(s=>s.team===i&&s.hp))))verdict1003(B)
 h.play('gun',.7)
}
function verdict1003(B){if(B.sheet?.k==='breaker'){B.end=result1403(B).won===(B.side===0)?'Victory':'Defeat';return}B.end=B.score[0]===B.score[1]?'Draw':B.score[B.side]>B.score[1-B.side]?'Victory':'Defeat'}
function scoreDuel1003(B){
 if(B.beacons1278){if((standard1397(B)?turn%4===3:turn%2)&&B.last1278!==turn){B.last1278=turn;const live=B.ships.filter(s=>s.hp>0);for(const p of B.beacons1278){const teams=new Set(live.filter(s=>Math.hypot(s.x-p.x,s.z-p.z)<=beaconRules.duelRadius).map(s=>s.team));if(teams.size===1)B.held1278[[...teams][0]]++}}B.score=B.held1278.slice();return}
 if(B.clash1271){B.score=[0,0];for(const s of B.ships){const hp=s.hp||s.fled||0;B.score[1-s.team]+=s.max-hp+(!hp?3:hp<=s.max/2?1:0)}return}
 B.score=[0,0]
 if(B.sheet?.k==='blockade')B.score[0]+=bonus1402(B)
 if(B.convoy){const c=count1400(B);B.score=[cargoPoints(c,false),cargoPoints(c,true)]}
 for(const group of B.warGroups||B.units.flat()){
 for(const s of group)if(s.rescue&&!s.hp&&!s.escaped)B.score[0]+=rescueBonus(
  s.points,!s.fled,s.fled?officer79(s.points,s.bridge?s.officerCost79||0:0,false,s.fled<=s.max/2,s.fled):0)
 const lead=group[0],enemy=1-lead.team
 const loss79=s=>s.bridge||(!s.hp&&!s.fled)?s.officerCost79||0:0
 for(const s of group)if(loss79(s))s.flagRolls=0
 if(lead.escort){const lost=group.filter(s=>!s.hp&&!s.fled).length,pts=group.reduce((a,s)=>a+s.points,0)
 B.score[enemy]+=squad79(pts,group.reduce((n,s)=>n+loss79(s),0),group.length,lost,group.every(s=>!s.hp))}
 else for(const s of group){const hp=s.hp||s.fled;B.score[enemy]+=officer79(s.points,loss79(s),!hp,hp<=s.max/2,s.fled)}
 }
}
let air276=[],held=[],vector257=[]
const courses=['Ahead','Port','Starboard','Half','Hold']
// Dedicated pre-order book. No turn dice consumed, no change to old battles.
function mob1331(B,h){
 if(B.mobDone1331)return false
 const pairs=B.units.map(groups=>{
 const ships=groups.flat(),boss=ships.find(s=>s.boss1331)
 return boss?[boss,...ships.filter(s=>s.line1331&&s.crew1105>boss.crew1105).sort((a,b)=>b.crew1105-a.crew1105)]:[]})
 for(const team of [B.side,1-B.side]){
 const pool=pairs[team],o=B.books[team].online
 if(pool.length<2||o.mob1331)continue
 const row=k=>`left:7%;width:81%;top:${10+k*13}%;--duel-row:1;`
 if(team!==B.side)box('mobwait','Rival choosing leadership…',row(2))
 else{
 const i=B.pick1331||1,b=pool[0],c=pool[i]
 box('mobhead','GREEN TIDE  /  LEADERSHIP',row(0))
 box('mobship',b.name+' · Ld '+b.crew1105+' → '+c.crew1105,row(1))
 box('mobother',c.name+' · Ld '+c.crew1105+' → '+b.crew1105,row(2),false,ice)
 if(pool.length>2&&box('mobnext','NEXT KROOZER   '+i+'/'+(pool.length-1),row(3),true))B.pick1331=i%(pool.length-1)+1
 for(const id of [i,0])if(box('mob'+!!id,id?'SWAP CREWS’ LEADERSHIP':'KEEP ROLLS',row(id?4:5),true)){o.mob1331=id+1;record(B);h.play('clank',.7)}
 }
 if(box('mobout','LEAVE DUEL',row(6),true))exit(h)
 return true
 }
 for(const team of [0,1]){
 const pool=pairs[team],b=pool[0],c=pool[B.books[team].online.mob1331-1]
 if(!c||b===c)continue
 const ld=b.crew1105;b.crew1105=c.crew1105;c.crew1105=ld
 for(const s of [b,c])s.ld=Math.min(10,s.crew1105+Number(!!s.free1331))
 }
 B.mobDone1331=true;return false
}
function command1330(B,h){
 if(B.set1330||!B.books.every(t=>t.online?.roll1330))return false
 const {side,books}=B
 for(let team=0;team<2;team++){
 const pool=B.ships.filter(s=>s.team===team&&s.flag1330),old=pool.find(s=>s.admiral1330)
 if(!old||pool.length<2)continue
 const o=books[team].online
 if(!o.flag1330){
 if(team!==side)continue
 const i=B.index1330??pool.indexOf(old),s=pool[i],gap=Math.min(55,(canvas.height-14)/7),w=Math.min(canvas.width*.84,405),x=(canvas.width-w)*.5-4
 const row=(k,t=0)=>`top:${(canvas.height-7*gap)/2+k*gap}px;left:${x+(t===2?w*.51:0)}px;width:${t?w*.49:w}px;--duel-row:1;`
 box('adTitle','NAVY   /   CHOOSE FLAGSHIP',row(0))
 box('adOld','★ '+old.name+' · Admiral Ld '+old.ld,row(1),false,ice)
 box('adShip',`${i+1}/${pool.length}   ${s.name}\n${s.title||s.cls} · Crew Ld ${s.crew1105} → ${old.ld}`,row(2))
 if(box('adPrev','◂ PREV',row(3,1),true))B.index1330=(i+pool.length-1)%pool.length
 if(box('adNext','NEXT ▸',row(3,2),true))B.index1330=(i+1)%pool.length
 if(box('adLock',s===old?'KEEP FLAGSHIP':'TRANSFER FLAG',row(4),true,ice)){o.flag1330=i+1;record(B);h.play('clank',.7)}
 box('adInfo',`${old.officerCost79} pts · ${old.flagRolls} rerolls follow the admiral`,row(5))
 if(box('adOut','LEAVE DUEL',row(6),true))exit(h)
 return true
 }
 }
 for(let team=0;team<2;team++){
 const pool=B.ships.filter(s=>s.team===team&&s.flag1330),old=pool.find(s=>s.admiral1330)
 if(!old||pool.length<2)continue
 const id=books[team].online.flag1330
 if(!id){box('adWait','Rival choosing flagship…','left:9%;width:78%;top:36%');if(box('adExit','LEAVE DUEL','left:18%;width:60%;top:54%',true))exit(h);return true}
 }
 for(let team=0;team<2;team++){
 const pool=B.ships.filter(s=>s.team===team&&s.flag1330),old=pool.find(s=>s.admiral1330),s=pool[books[team].online.flag1330-1]
 if(!old||!s||old===s)continue
 s.points+=old.officerCost79;old.points-=old.officerCost79
 s.ld=old.ld;old.ld=old.crew1105
 for(const key of ['officerCost79','flagRolls','admiral1330','rankLd']){s[key]=old[key];old[key]=0}
 }
 B.set1330=true;return false
}
// The same restore contract for a live opponent and two returning captains.
function restoreCaptain(r,peer=null){return {peer,direct1414:r.direct1414||null,lead1331:!!r.lead1331,mob1331:r.mob1331||0,roll1330:!!r.roll1330,flag1330:r.flag1330||0,variant1278:r.variant1278||0,clash1271:!!r.clash1271,short1270:!!r.short1270,rules391:r.rules391||0,repeatContest:!!r.repeatContest,tieVotes:Array.from(r.tieVotes||[]),roundOrder:!!r.roundOrder,rankTie:!!r.rankTie,pickGroup:!!r.pickGroup,steps391:r.steps391||0,map109:r.map109,chart1253:r.chart1253?Array.from(r.chart1253):Array(96).fill(0),vote109:r.vote109,startElo:r.startElo,infected:r.infected,privateMatch:r.privateMatch,list:r.list,fit:readFit(r),since:r.since,salt:r.salt,foe:r.foe,untimed:r.untimed,dial:r.dial,revision:r.revision,running:r.running,ticked:r.ticked,frozen:r.frozen,goldTime:r.goldTime,violetTime:r.violetTime,pauseAt:r.pauseAt,resumeAt:r.resumeAt,verdictClock:r.verdictClock,decisions:Array.from(r.decisions||[]),sequence1411:Array.from(r.sequence1411||[]),limit1407:r.limit1407||0,extra1407:Array.from(r.extra1407||[]),count:r.count,sweep208:Array.from({length:70},(_,i)=>r.sweep208?.[i]||0),air276:Array.from({length:750},(_,i)=>r.air276?.[i]||0),more1313:Array.from({length:900},(_,i)=>r.more1313?.[i]||0),split1312:Array.from({length:300},(_,i)=>r.split1312?.[i]||0),orders:Array.from({length:100},(_,i)=>r.orders[i])}}
function priorClockResult(r){
 if(!r?.foe||!r.salt||r.untimed)return null
 for(const t of having('signal')){
  if(!t.player||t.player===me)continue
  const found=matchingClock(r,t.signal)
  if(found)return found
 }
 return null
}
// Keep the same 32-match horizon as the rating duplicate guard. No orders or names.
function clockFormat(r){return (r.rules391||0)+256*(r.limit1407||0)+65536*(Number(!!r.privateMatch)+2*Number(!!r.clash1271)+4*Number(!!r.short1270)+8*(r.side||0))}
function archiveClock(r){
 if(!r?.salt||!r.finishedAgainst||r.untimed||!(r.verdictClock%4))return
 const row=[r.salt,r.finishedAgainst,r.startElo||1000,r.verdictClock,r.variant1278||0,clockFormat(r)],prior=r.timedHistory||[]
 for(let i=0;i+5<prior.length&&row.length<192;i+=6){
  if(prior[i]===r.salt&&prior[i+1]===r.finishedAgainst)continue
  for(let j=0;j<6;j++)row.push(prior[i+j])
 }
 r.timedHistory=row
}
function matchingClock(r,v){
 const format=clockFormat(r)^524288,variant=r.variant1278||0
 if(v.salt===r.foe&&v.finishedAgainst===r.salt&&v.verdictClock%4&&!v.untimed&&clockFormat(v)===format&&(v.variant1278||0)===variant)return v
 const rows=v.timedHistory||[]
 for(let i=0;i+5<rows.length;i+=6){
  if(rows[i]===r.foe&&rows[i+1]===r.salt&&rows[i+4]===variant&&rows[i+5]===format&&rows[i+3]%4)return {salt:rows[i],startElo:rows[i+2],verdictClock:rows[i+3]}
 }
 return null
}
function clockOutcome(side,loss){return loss===3?'Draw':loss===side+1?'Defeat':'Victory'}
function recoverRating(r,receipt,record,list){
 if(duelSheet(r))return 'Unrated'
 if(!record)return null
 const result=postDuel(record,r,receipt,clockOutcome(r.side,receipt.verdictClock%4),list)
 return 'Elo '+(result||record.elo||1000)
}
// Carry the unread result on its captain, not in a transient menu string.
function acceptClock(r,receipt,record,list){
 if(!r?.foe||receipt?.salt!==r.foe||r.untimed||!r.salt||!receipt.verdictClock||!(receipt.verdictClock%4)||receipt.verdictClock>11)return false
 const summary=recoverRating(r,receipt,record,list)
 if(!summary)return false
 r.verdictClock=receipt.verdictClock;r.draft208=[];r.finishedAgainst=r.foe
 archiveClock(r)
 r.noticeAgainst=r.foe;r.noticeElo=summary==='Unrated'?0:(record.elo||1000);r.noticeSalt=r.salt;r.foe=0
 return true
}
function unreadClock(r){
 if(!r?.noticeSalt||r.noticeSalt!==r.salt||!r.noticeAgainst||r.noticeAgainst!==r.finishedAgainst||r.foe||r.untimed)return ''
 const code=r.verdictClock,loss=code%4
 if(!loss||code>11)return ''
 return clockOutcome(r.side,loss)+' · '+(code>=8?'Disconnect':code>=4?'Concession':'Time expired')+' · '+(r.noticeElo?'Elo '+r.noticeElo:'Unrated')
}
function mirroredReason(code,side){
 if(code>=8)return code%4===side+1?'Disconnected':'Rival disconnected'
 if(code>=4)return code%4===side+1?'Conceded':'Rival conceded'
 return 'Time expired'
}
function clockFinish(B,loss,why){
 if(B.end)return
 seat.online.verdictClock=loss+(why==='Conceded'||why==='Rival conceded'?4:why==='Rival disconnected'||why==='Disconnected'?8:0)
 const r=logbook();if(r){r.draft208=[];r.finishedAgainst=seat.online.foe;r.verdictClock=seat.online.verdictClock;archiveClock(r);r.foe=0}
 B.end=clockOutcome(B.side,loss);B.reasonClock=why;B.log=why
 B.menu1412=false;B.edit1312=null
 const rival=B.books[1-B.side]
 if(!rival.online&&B.lastCaptain)B.books[1-B.side]=B.lastCaptain
 snapshot(B,why)
 B.books[1-B.side]=rival
}
function clockUI(h,B,draw,act){
 const a=seat.online,b=B.books[1-B.side].online
 if(a.untimed||!b||B.end||grace)return false
 const now=Math.floor(Date.now()/1000),books=B.books.map(t=>t.online)
 const [key,mask]=windowFor(turn,a.rules391,books,draw,act,B.clear208,B.sheet?.first||0)
 // A newer rival window can arrive before its orders. A skipped timer must
 // not leave a stale lock button active while we rebuild the phase.
 if(key>0&&books.some(q=>q.dial>key)){
  box('clockSync','Synchronising orders…','left:50%;transform:translateX(-50%);top:36%;width:210px;',false,ice)
  if(box('clockBack','Return to duels','left:50%;transform:translateX(-50%);top:53%;width:170px;',true,ice))exit(h,true)
  return true
 }
 const state=tickClock(a,b,key,mask,now);if(!state)return false
 const {update,remain,votes,frozen,loss}=state,r=logbook()
 for(const k in update){if(a[k]!==update[k])a[k]=update[k];if(r&&r[k]!==update[k])r[k]=update[k]}
 if(loss){clockFinish(B,loss,'Time expired');return true}
 // A Leave tap belongs only to the screen on which it was made.
 if(!!B.leavePaused!==frozen){confirm=false;B.leavePaused=frozen}
 const mine=B.side,other=1-mine,short=canvas.height<480
 const label=frozen?'Resume':votes[0]?'Cancel pause':votes[1]?'Agree pause':'Pause'
 const who=t=>(mask&(1<<t)?'▸':'')+(t===mine?'You ':'Rival ')+clockText(remain[t])
 const style=`${B.edit1312?"z-index:102;":""}top:calc(env(safe-area-inset-top) + ${B.edit1312?3:short?47:65}px);left:50%;transform:translateX(-50%);width:min(78%,316px);`
 if(box('duelTimer',who(mine)+'   '+who(other)+'   ·   '+label,style,true,frozen?ice:Math.min(...remain)<60?'#ffad97':gold,'padding:6px 1px;font:bold 12px Georgia;line-height:1.2;')){
  const field=votes[0]?'resumeAt':'pauseAt',stamp=votes[0]?Math.max(now,a.pauseAt||0,b.pauseAt||0):Math.max(now,1+(a.resumeAt||0),1+(b.resumeAt||0))
  confirm=false;a[field]=stamp;if(r)r[field]=stamp;h.play('click',.55)
  // A request alone is not a pause. Keep the current allocation visible
  // while waiting for the rival; mutual freeze still blocks all edits.
  if(!frozen&&B.edit1312&&!votes[1])return false
  return true
 }
 if(frozen&&box('pausedLeave',confirm?'Concede':'Leave','left:50%;transform:translateX(-50%);top:56%;width:130px;',true,'#ffad97')){if(confirm)clockFinish(B,mine+1,'Conceded');else {confirm=true;B.leaveUntil=Date.now()+5000;B.leavePlayUntil=time.now+5}}
 if(frozen)box('clockPaused','BOTH CAPTAINS PAUSED','left:50%;transform:translateX(-50%);top:42%;width:230px;',false,ice)
 return frozen
}
function table(h,B,dt){
 // Local confirmation only, independent of any paused battle timer.
 if(confirm&&(Date.now()>=B.leaveUntil||time.now>=B.leavePlayUntil))confirm=false
 // Number buttons are only live when the picker is drawn, never behind pause or sync.
 if(B.labels208)for(const tag of B.labels208)if(tag.at.y!==-30)tag.at.y=-30
 B.waves??=[];B.mines??=[];B.sparks??=[];B.mineId??=0
 const {side,books,ships,units}=B,other=books[1-side],small=canvas.width<650||canvas.height<490
 if(other.online&&other.player&&!B.end&&B.lastCaptain?.online.salt!==other.online.salt)B.lastCaptain={player:other.player,online:{salt:other.online.salt,startElo:other.online.startElo,infected:other.online.infected}}
 if(!B.end&&other.online?.verdictClock)clockFinish(B,other.online.verdictClock%4,mirroredReason(other.online.verdictClock,side))
 // A returning seat can appear on the first frame past a deadline.
 // Settle the observed outage before either rebind path forgets its start.
 if(!B.end&&B.signalLostAt!=null&&!seat.online.untimed){
  const due=lostSignal(seat.online,side,B.signalLostAt,Date.now()/1000)
  if(due.loss)clockFinish(B,due.loss,due.timeout?'Time expired':'Rival disconnected')
 }
 const missing=!other.online||!!other.online.quit||!other.player
 // Never transfer an armed Leave button across a change of signal.
 if(missing!==!!grace)confirm=false
 if(missing){
 if(!B.end&&!other.online?.quit)for(const q of having('online'))if(q!==seat&&q.player&&q.player!==seat.player&&!q.online.quit&&q.online.salt===seat.online.foe&&q.online.foe===seat.online.salt&&q.online.rules391===seat.online.rules391&&same1407(q.online,seat.online)&&(q.online.variant1278||0)===(seat.online.variant1278||0)&&!!q.online.clash1271===!!seat.online.clash1271&&!!q.online.short1270===!!seat.online.short1270&&q.online.privateMatch===seat.online.privateMatch&&(!seat.online.privateMatch||allowed1414(seat,q))){confirm=false;books[1-side]=q;seat.online.peer=q;return}
 const now=Date.now()/1000,o=seat.online
 B.signalLostAt??=now
 const gap=lostSignal(o,side,B.signalLostAt,now)
 grace=Math.max(.001,gap.elapsed);B.gapLabel=gap.paused?'Signal lost · paused':gap.label
 if(!B.end&&(other.online?.quit||gap.loss)){
  if(!o.untimed){
   if(other.online?.quit)clockFinish(B,2-side,'Rival conceded')
   else clockFinish(B,gap.loss,gap.timeout?'Time expired':'Rival disconnected')
  }else{B.end='Opponent left';o.quit=true;const r=logbook();if(r)r.foe=0}
 }
 }else{grace=0;B.signalLostAt=null}
 if(!grace&&!B.end&&seat.online.roll1330&&!turn&&(mob1331(B,h)||command1330(B,h)))return
 B.manual208=true;if(!grace&&!B.end)settle208(B)
 if(!B.clear208&&!B.end&&!grace&&books.every(q=>q.online?.count>turn)){
 const completed=schedule391(B,turn)
 payDraw(B,completed)
 if(!turn)snapshot(B,'Deployment');resolve(h,B);if(seat.online.count>turn+1)B.shots=[];snapshot(B,turn%2?'Fire · End phase':'Movement');turn++;B.menu1412=false;B.queue1411=[];B.edit1312=null;B.plans1312=[];vector257=[];air276=[];held=[];retreat=false;patrol=false;coverPick=[];aim107=[];draft=[];chosen=0;confirm=false;h.play('clank',.6)
 }
 // Standard gates the captain, never the choice of group within that captain's phase.
 const standard=standard1397(B),ready1410=!B.end&&!grace&&!B.clear208
 const draw=ready1410&&!standard&&schedule391(B,turn),act=draw&&active391(B,turn)
 const waiting1410=standard&&!acts1397(B,side)
 if(ready1410&&seat.online.count<=turn&&(waiting1410||draw&&!(draw.total?.[side]??draw.seq.some(a=>a.team===side)))){seat.online.steps391=0;seat.online.count=turn+1;record(B)}
 if(act?.team===side)chosen=act.j
 const firing=turn%2,locked=!!draw?.prompt||waiting1410||!!draw&&act?.team!==side||seat.online.count>turn||!!B.end||!!B.clear208
 const queue=B.queue1411??=[]
 function prioritize1411(j){if(standard&&!queue.includes(j))queue.push(j);retreat=false}
 function select1410(j){if(!locked&&!draw&&j!==chosen){chosen=j;retreat=false;patrol=false;h.play('click',.5)}}
 const own=units[side],enemy=units[1-side],live=u=>u?.some(q=>q.hp)
 if(!live(own[chosen]))chosen=Math.max(0,own.findIndex(live))
 if(!firing)for(const s of ships)if(acts1397(B,s.team)){s.lock54=false;s.boost=0;s.heading257=false;s.retros=false}
 const m=h.marks;m.fill(0);m.set([6,4,.17,time.now],16);for(let i=0;i<40;i++)m[34+i*4]=-1;for(let i=50;i<56;i++)m[i*4+3]=-1
 const mark=own[chosen]?.find(s=>s.hp)
 if(mark&&!locked){if(!firing){const p=course(mark,draft[chosen]||0,(held[chosen]&56)===40?14:0,true,(held[chosen]&56)===24);m.set([p.x,p.z,.22,1],200)}else{const r={front:0,left:0,right:0,rear:0};for(const w of mark.weapons)if(!w.mine&&!w.bays&&!offline63(mark,w))for(const a of h.arcs(w))r[a]=Math.max(r[a],(w.range||w.speed||30)*.1);m.set([mark.x,mark.z,mark.yaw,2]);m.set([r.front,r.left,r.right,r.rear],8)}}
 ships.forEach((s,i)=>{
 if(!s.hp&&s.trackUntil>time.now){
  s.tag.at.x=s.x;s.tag.at.z=s.z;s.tag.at.y=.45;s.tag.text='END · '+s.endTrack
  s.t.at.y=s.hulk?.13:-30;return
 }
 if(!s.hp){if(s.hulk){s.t.at.x=s.tag.at.x=s.x;s.t.at.z=s.tag.at.z=s.z;s.t.at.y=.13;s.t.rotation.z=.55;s.tag.at.y=.4;s.tag.text=s.hulk===2?'BURNING HULK':'HULK'}else s.t.at.y=s.tag.at.y=-30;return}
 const k=Math.min(1,dt*6);s.tag.at.x=s.t.at.x+=(s.x-s.t.at.x)*k;s.tag.at.z=s.t.at.z+=(s.z-s.t.at.z)*k;s.t.rotation.y+=(s.yaw-s.t.rotation.y)*k
 let tag=s.rescue?'◆ FLAG '+(s.j+1)+' · '+s.hp+'/'+s.max:s.line1403?'◆ '+(s.j+1)+' · '+s.hp+'/'+s.max:s.cargo1400?'◆ '+(s.j+1):`${s.admiral1330?'★ ':''}${s.j+1} · ${s.hp}/${s.max}${s.weapons.some(w=>w.mine)?' ✦':''}${flags63(s)?' !':''}`;if(s.heldHull)tag+=' · '+hullBoxes(s);else if(s.trackUntil>time.now)tag+=' · END '+s.endTrack;if(s.tag.text!==tag)s.tag.text=tag
 m.set([s.x,s.z,s.team+radius(s),s.team===side?s.j===chosen?1:0:draft[chosen]===s.j+1&&firing?2:0],32+i*4)
 })
 const dust=B.dust66??=[];while(dust.length<(B.blasts?.length||0)){
  const q=spawn({label:true,glowball:2.1,at:[1,0,-30,0],size:[.14,.04,.14],color:[.75,.19,45]});dust.push(q);localThings.push(q)
 }
 for(let i=0;i<dust.length;i++){const b=B.blasts[i],p=dust[i].at;p.y=b?.055:-30;if(b){p.x=b.x;p.z=b.z}}
 drawMines(B,dt)
 B.shots=B.shots.filter(q=>{q.delay-=dt;if(q.delay>0)return true;h.beam(q.s,q.t,0);return false})
 gpu.writeBuffer(m)
 if(!B.end&&books.every(q=>q.online?.count>turn)&&!B.clear208)return
 if(clockUI(h,B,draw,act)&&!B.end)return
 if(B.edit1312&&!B.end&&!locked&&!grace){draw1312(B);return}
 if(!B.menu1412&&!locked&&!grace&&!draw&&h.homeKey185?.('next')){for(let n=1;n<=own.length;n++){const j=(chosen+n)%own.length;if(live(own[j])){select1410(j);return}}}
 function target1413(n){
  prioritize1411(chosen);draft[chosen]=n;aim107[chosen]=null
  if(B.plans1312)B.plans1312[chosen]=null
 }
 if(firing&&!locked&&!grace&&h.homeKey185?.('nearest230'))target1413(0)
 if(!B.menu1412&&!locked&&!grace&&pointer.down&&!B.down){const p=h.pick();if(p){const near=ships.filter(s=>s.hp).sort((a,b)=>dist(a,{x:p[0],z:p[1]})-dist(b,{x:p[0],z:p[1]}))[0];if(near&&Math.hypot(p[0]-near.x,p[1]-near.z)<.5){if(near.team===side){select1410(near.j);B.down=true;return}else if(firing){target1413(near.j+1)}}}}B.down=pointer.down
 const top='top:calc(env(safe-area-inset-top) + 8px);',mid='left:50%;transform:translateX(-50%);',bot=n=>`bottom:calc(env(safe-area-inset-bottom) + ${n}px);`
 const balances=B.units.map((f,t)=>commandBalance(f,draw,t)),rollsLeft=t=>balances[t].fleetLeft
 const shortRolls=canvas.width<720&&balances.some(b=>b.champ)
 const compact=canvas.width<720||canvas.height<480, rival=compact?(side?'Gold':'Violet'):other.player?.name||'Rival',ownName=compact?(side?'Violet • YOU':'Gold • YOU'):localTitle1304(B.names[side]).toUpperCase()+' • YOU' 
 box('status',`${shortRolls?'You':ownName} ${balances[side].label} · ${B.score[side]}:${B.score[1-side]} · ${balances[1-side].label} ${rival}\n${B.rating?B.end+" · Elo "+B.rating:B.end||grace>0&&B.gapLabel||(B.clear208?'Blast clearance · '+(clearingSide(B.clear208)===side?'Your pick':'Rival picking'):`Round ${1+round1397(B)} / ${isFinite(limit1407(seat.online))?limit1407(seat.online):'∞'}  ·  ${firing?'FIRE':'MOVE'}  ·  ${standard?(locked?'Rival turn':queue.length?'Order '+queue.map(i=>i+1).join(' → '):'You · any group'):draw?.prompt?(draw.prompt.team===side?'Your pick':'Rival picking'):act?(compact?'':modes391[seat.online.rules391]+' · ')+(act.team===side?'You':'Rival')+' #'+(act.j+1):locked?'Awaiting rival':other.online?.count>turn?'Rival ready':'Your orders'}`)}\n${duelDispatch(B,time.now)||B.price+' : '+B.price+(standard?(locked?'   •   waiting':'   •   edit until phase end'):draw?'   •   group orders':'   •   simultaneous orders')}`,top+mid+'width:min(67%,470px);padding:3px;line-height:1.15;font-size:12px'+(!B.end?';white-space:pre;overflow:hidden;max-height:'+(canvas.height<480?38:55)+'px;'+(canvas.height<480?'padding:0 3px;line-height:12px;':''):''))
 if(!B.end&&!B.menu1412&&!B.edit1312&&!grace){
  h.reference?.(referenceSheet(seat.online),'duel battle',top+'right:calc(env(safe-area-inset-right) + 4px);width:14%;max-width:74px;height:34px;')
 }
 if(!B.menu1412&&box('leave',B.end?'Exit':confirm?'Confirm':'Leave',top+'left:calc(env(safe-area-inset-left) + 4px);width:14%;max-width:80px',true,'#ffad97')){if(B.end||confirm){if(!B.end&&!seat.online.untimed&&B.lastCaptain){clockFinish(B,B.side+1,'Conceded');return}if(B.rec?.film)duelResult(B.rec.film);seat.online.quit=true;seat.ends=time.now+2;seat=null;exit(h);return}confirm=true;B.leaveUntil=Date.now()+5000;B.leavePlayUntil=time.now+5}
 if(B.end){
 B.menu1412=false; if(B.rec?.film&&box('replay1275','Replay',top+'right:calc(env(safe-area-inset-right) + 4px);width:14%;max-width:80px',true,ice)){
 const film=B.rec.film;seat.online.quit=true;seat.ends=time.now+2;seat=null;exit(h);selecting=false;home110=false;duelResult(film,true);return}
 const row188=i=>mid+`top:${54+i*12}%;width:244px;`
 if(B.opponent188?.B&&box('copy188',B.copy188||'COPY ENEMY FLEET',row188(0),true,ice))copyEnemy1306(B,B.opponent188.B,B.clash1271?0:B.opponent188.id)
 if(B.name188&&box('friend188','ADD FRIEND · SPAWN PROFILE',row188(1),true,gold))open('https://www.spawn.co/@'+encodeURIComponent(B.name188.replace(/^@/,'')))
 box('result',`${B.end.toUpperCase()}${B.reasonClock?" · "+B.reasonClock:""}\nYOU ${B.score[side]}  :  ${B.score[1-side]} RIVAL`,mid+'top:31%;width:270px;font-size:18px');return}
 if(grace){
  if(seat.online.frozen&&!seat.online.untimed){
   box('lostPause','BOTH CLOCKS PAUSED',mid+'top:37%;width:226px;',false,ice)
   if(box('resumeSignal','Resume clocks & reconnect',mid+'top:51%;width:230px;',true,gold)){
    const now=Date.now()/1000,update=resumeSignal(seat.online,now),r=logbook()
    for(const k in update){seat.online[k]=update[k];if(r)r[k]=update[k]}
    confirm=false;B.signalLostAt=now;h.play('click',.55)
   }
  }
  if(seat.online.privateMatch){
   const returning=[...having('signal')].find(q=>q.player&&q.player!==me&&q.signal.privateMatch&&q.signal.salt===seat.online.foe&&q.signal.foe===seat.online.salt)
   const invite=!seat.online.direct1414&&returning&&(!me.party?.id||me.party.id!==returning.player.party?.id)
   if(!returning||invite){if(box('rescue1325',invite?'INVITE BACK TO PARTY':'INVITE BACK TO ROOM',mid+bot(38)+'width:216px;',true,ice))open(invite?'spawn:party/add/'+returning.player:'spawn:invite')}
   else box('resume1325','Party ready · rival taps Resume',mid+bot(38)+'width:230px;',false,ice)
  }
  return
 }
 if(draw?.dice){
  const shortBag=canvas.height<480,colors=['#ffd377','#eab1ff'],colour=colors[draw.color]||ice
  const y=shortBag?78:98
  const shift=shortBag?0:Math.max(0,220-canvas.width/2)
  const at=(x,w,dy=0)=>`top:calc(env(safe-area-inset-top) + ${y+dy}px);left:calc(50% + ${x+shift}px);width:${w}px;pointer-events:none;`
  const trim='font:bold 11px Georgia;line-height:14px;padding:3px 0;height:22px;white-space:nowrap;'
  box('drawBadge',`${draw.prompt?'DRAW':draw.color===side?'YOU':'RIVAL'}`,at(-128,82),false,colour,trim+'text-align:left;padding-left:7px;border-radius:12px 4px 4px 12px;')
  box('drawDie','⚄',at(-75,21),false,'#201324',trim+`background:${colour};transform:rotate(9deg);border-radius:5px;font-size:15px;`)
  for(const t of [0,1]){
   const used=draw.total[t]-draw.left[t]-Number(!draw.prompt&&draw.color===t)
   box('bagCount'+t,`⚄ ${draw.dice[t]} · ${Math.max(0,used)} used`,at(-44+t*86,85),false,colors[t],trim+'border-radius:4px 4px 12px 12px;background:#211927;')
  }
 }else if(draw?.result&&!draw.prompt)box('initiativeResult',draw.result+' · Gold / Violet',mid+'top:96px;pointer-events:none;',false,ice,'font-size:11px;padding:4px;')
 if(draw?.prompt){
  const p=draw.prompt,ours=p.team===side,offset=canvas.height<480?102:130
  const wide=canvas.height<420&&canvas.width>=600
  const center=mid+(wide?'width:min(68%,464px);':'width:min(74%,360px);')
  box('choiceTitle',(ours?p.title:'Rival deciding…')+'\n'+(side?'You: Violet':'You: Gold')+' · '+rollsLeft(side)+' fleet re-rolls'+(balances[side].champ?' · C'+balances[side].local+' ship-only':''),center+`top:${offset}px;`+(wide?'font-size:13px;line-height:16px;padding:4px;':''))
  if(ours){
   if(B.optionIndex!==p.index){B.optionIndex=p.index;B.option=1}
   const row=offset+(canvas.height<420?68:80),cycle=!p.group&&p.options.length>2
   if(cycle&&box('cycleOrder',p.options[B.option]+'  ↻',center+`top:${row}px;`,true,ice))B.option=B.option%(p.options.length-1)+1
   for(const v of (p.group?p.options.map((_,i)=>i):[0,cycle?B.option:1]))if(box(p.group?'pickUnit'+v:v?'choiceYes':'choiceNo',v&&cycle?'Force first':p.options[v],p.group&&wide?`left:calc(50% + ${v%2?3:-201}px);width:198px;top:${row+Math.floor(v/2)*39}px;height:35px;padding:4px;font-size:13px;white-space:nowrap;overflow:hidden;`:p.group?center+`top:${row+v*Math.min(44,Math.max(28,Math.floor((canvas.height-row-8)/p.options.length)))}px;padding:5px;font-size:14px;white-space:nowrap;overflow:hidden;`:center+`top:${row+(cycle?48:0)+(v?0:48)}px;`,true,p.group?ice:v?gold:ice)){
    const r=logbook()
    if(p.tieKey){
     const votes=Array.from(seat.online.tieVotes||[])
     votes.push(p.tieKey+v);seat.online.tieVotes=votes
     if(r)r.tieVotes=votes
    }else{
     const a=Array.from(seat.online.decisions||[]);while(a.length<=p.index)a.push(0);a[p.index]=v+1;seat.online.decisions=a
     if(r)r.decisions=a
    }
    B.draw391=null;h.play('clank',.7);return
   }
  }
  return
 }
 if(grace||prompt208(h,B,mid,bot)||locked)return
 if(!mark){for(let j=0;j<5;j++)put1407(seat.online,'orders',index1397(B)*5+j,0);seat.online.count=turn+1;record(B);return}
 const label=u=>u[0].line1403?'LINE':u[0].cargo1400?'CARGO':small?u[0].cls.slice(0,4).toUpperCase():u[0].cls.toUpperCase(),gap=canvas.height<480?36:small?43:48
 const group=own[chosen],eligible=j=>(patrol?own:enemy)[j]?.some(q=>q.hp&&(!patrol||dist(mark,q)<=4))
 const bay=mark.weapons.find(w=>w.bays||w.mine),power=bay&&(reduced(mark)?Math.ceil(deckPower(mark,bay)/2):deckPower(mark,bay))
 const torps=group.some(q=>q.hp&&q.weapons.some(w=>w.torp)),loaded=group.some(q=>q.hp&&q.weapons.some(w=>w.torp&&w.loaded))
 const chip=(id,text,ready,half,second=false)=>box(id,text,bot(62+gap*2)+(half?`left:${second?46:3}%;width:42%;`:mid+'width:min(74%,340px);')+'padding:9px 1px',true,ready?ice:'#ffb58f')&&ready
 const request=j=>(held[j]||0)&56,straight=j=>[16,40].includes(request(j))
 function reset1412(){
  const i=queue.indexOf(chosen);if(i>=0)queue.splice(i,1)
  draft[chosen]=0;held[chosen]=0;coverPick[chosen]=0;aim107[chosen]=null;vector257[chosen]=0;air276[chosen]=undefined
  if(B.plans1312)B.plans1312[chosen]=null
  retreat=patrol=false;B.menu1412=false;h.play('click',.55)
 }
 if(!firing&&!B.menu1412&&h.homeKey185?.('undo')){reset1412();return}
 if(B.menu1412){
  const pitch=Math.min(51,(canvas.safeArea[3]-16)/6),w=Math.min(384,canvas.safeArea[2]-64),center=canvas.safeArea[0]+(canvas.safeArea[2]-44)/2
  const pos=(i,j=-1)=>`left:${center-w/2+(j>0?w/2+2:0)}px;width:${j<0?w:w/2-2}px;top:${canvas.safeArea[1]+canvas.safeArea[3]/2+(i-3)*pitch}px;height:${pitch-3}px;display:flex;align-items:center;justify-content:center;padding:2px;line-height:1.1;`
  box('title1412',`${chosen+1} · ${mark.name} · Ld ${leadership(group)}`,pos(0))
  const choices=[[empty(group)?8:0,'No order'],[0,'Reload'],[16,'Lock On'],[32,'Brace'],[40,'All Ahead Full'],[48,'Burn Retros'],[24,'Come to New Heading']]
  for(const [i,[next,name]] of choices.entries()){
   if(i===1&&!empty(group))continue
   const picked=request(chosen)===next
   if(box('cmd1412'+i,(pointer.touch?'':binding(slots1413[i])+' · ')+(picked?'✓  ':'')+name,pos(1+(i>>1),i===6||!i&&!empty(group)?-1:i%2),true,picked?gold:ice)){
    prioritize1411(chosen);held[chosen]=next|(next===8?0:(held[chosen]&64))
    let d=draft[chosen]||0;if(d>=5)d-=4
    draft[chosen]=next===24?(picked?draft[chosen]:1):next===48?4:next===40||d===4||next===16&&d!==3?0:d
    B.menu1412=false;h.play('click',.55);return
   }
  }
  if(box('reset1412','Reset group',pos(5,0),true,'#ffb58f'))reset1412()
  if(box('back1412','Back',pos(5,1),true,ice)||h.homeKey185?.('menu'))B.menu1412=false
  return
 }
 const heldBit=bit=>!!(held[chosen]&bit)
 if(!firing){
  const wings=B.waves.filter(m=>m.bomb&&m.team===side&&m.source?.j===chosen)
  if(wings.length||group.some(s=>s.cap)){
   const saved=air276[chosen]??=Array(16).fill(0);let idx=(vector257[chosen]||0)>>4,v=saved[idx];const groupCAP=group.some(s=>s.cap)
   const attached=groupCAP&&idx===wings.length+1
   if(wings.length||groupCAP){if(box('which259',attached?'1 CAP ↻':idx?'#'+wings[idx-1]?.id+' ↻':'ALL ↻',bot(111+gap*2)+'left:10px;padding:7px;',true,gold))vector257[chosen]=16*((idx+1)%(Math.min(15,wings.length+Number(groupCAP))+1))}
   const seq=[0],one=idx?wings[idx-1]:null
   if(!attached&&(one?!one.patrol95:wings.some(m=>!m.patrol95)))enemy.forEach((u,i)=>{if(live(u))seq.push(i+1)})
   if(one?one.patrol95:groupCAP||wings.some(m=>m.patrol95))own.forEach((u,i)=>{if(live(u)&&(!attached||i!==chosen))seq.push(i+8)})
   seq.push(6);const d=v%16
   if(box('air257',d===6?(idx?'RECALL ↻':'RECALL ALL ↻'):d>=8?'CAP → '+(d-7)+' ↻':d?'WINGS → '+d+' ↻':'CONTINUE ↻',bot(111+gap*2)+'left:84px;padding:7px;',true,ice)){prioritize1411(chosen);if(idx)saved[0]=0;else saved.fill(0,1);saved[idx]=seq[(seq.indexOf(d)+1)%seq.length]}

  }
  const key=request(chosen),names={0:empty(group)?'Reload':'No order',8:'No order',16:'Lock On',24:'New Heading',32:'Brace',40:'All Ahead Full',48:'Burn Retros'}
  const officer=draw?.localSpent?.[side]===chosen?null:localOfficer(group)
  const flag=key!==8&&(key||empty(group))&&(officer||rollsLeft(side)>0)
  if(group.some(q=>flagshipRestricted(q,round1397(B)+1)))box('no1412','Flagship · no special orders this turn',mid+bot(62+gap*2)+'width:260px;')
  else if(chip('reload',names[key]+' · Ld '+leadership(group)+' ▾',true,!!flag)){B.menu1412=true;h.play('click',.5);return}
  if(!(group.some(q=>flagshipRestricted(q,round1397(B)+1)))&&flag&&chip('retry',officer?'Champ ×'+officer.shipRolls+(heldBit(64)?' · retry':' · save'):heldBit(64)?'★ Retry on fail':'☆ Save reroll',true,true,true))held[chosen]^=64
 }else if(firing){
  B.plans1312??=[]
  const rows1312=options1312(h,B,group)
  if(rows1312.length&&box('splitOrder',B.plans1312[chosen]?'SPLIT ✓':'SPLIT FIRE',bot(111+gap*2)+'right:calc(env(safe-area-inset-right) + 4px);padding:7px;font-size:12px;',true,gold)){
   for(const r of rows1312)r.p=r.targets.map((_,i)=>i?0:r.n)
   const prev=B.plans1312[chosen]||[]
   let selected=0
   rows1312.forEach((r,i)=>{const own=prev.filter(v=>r.targets.includes(B.ships[((v>>>8)&255)-1])&&r.s===B.ships[(v>>>24)-1]&&r.w===r.s.weapons[((v>>>16)&255)-1]);if(own.length){if(own[0]===prev[0])selected=i;r.p=r.targets.map(q=>(own.find(v=>B.ships[((v>>>8)&255)-1]===q)||0)&255);if(r.ratings)r.n=Math.min(...r.ratings.filter((_,j)=>r.p[j]))}})
   B.edit1312={rows:rows1312,i:selected,page:0};return
  }
  if(bay){
   const name=bay.mine?'Mines':mark.marine1279?'TH':'360° Bays',ready=bay.loaded&&power>0
   const mode=!power?'Damaged':!bay.loaded?'Empty':heldBit(64)?'Hold':bay.mine?'Launch':coverPick[chosen]===7?'A 30cm':coverPick[chosen]===6?mark.marine1279?'Bomb 20cm':'F+B':coverPick[chosen]?'CAP '+coverPick[chosen]:mark.marine1279?'Raid 20cm':'B 20cm'
   if(chip('cap',`${name} ${power} · ${mode}${ready?' ↻':''}`,ready,torps)){
    prioritize1411(chosen);if(!bay.mine&&!heldBit(64)&&!coverPick[chosen])coverPick[chosen]=mark.marine1279?6:power>=2?6:boats1064(mark)?7:chosen+1
    else if(coverPick[chosen]===6)coverPick[chosen]=mark.marine1279?chosen+1:boats1064(mark)?7:chosen+1
    else if(coverPick[chosen]===7)coverPick[chosen]=chosen+1
    else{held[chosen]^=64;coverPick[chosen]=0}
   }
  }
  if(torps&&chip('fish',`T 30cm · ${!loaded?'Empty':heldBit(128)?'Hold ↻':'Launch ↻'}`,loaded,!!bay,true)){prioritize1411(chosen);held[chosen]^=128}
 }
 patrol=firing&&!!bay?.bays&&coverPick[chosen]>0&&coverPick[chosen]<=5&&!heldBit(64)
 const all107=[...B.waves,...B.mines],marks107=all107.filter(q=>q.team!==B.side&&all107.indexOf(q)<255&&group.some(s=>s.hp&&s.weapons.some(w=>(w.fp||w.lance)&&!w.nova&&!offline63(s,w)&&bears(h,s,q,w)&&!through(B,s,q))));
 const focus107=draft[chosen]===6?aim107[chosen]:null;
 if(firing&&marks107.length&&box('screen98',focus107?`${B.mines.includes(focus107)?'MINE':focus107.bomb?'CRAFT':'TORPS'} ${marks107.indexOf(focus107)+1}/${marks107.length} · ${Math.round(dist(mark,focus107)*10)}cm ↻`:draft[chosen]===6?'WAVES · NEAREST ↻':'WAVES',bot(111+gap*2)+'left:12px;padding:7px 11px;',true,draft[chosen]===6?gold:ice)){
 prioritize1411(chosen);const next=draft[chosen]!==6?-1:marks107.indexOf(focus107)+1;draft[chosen]=next>=marks107.length?0:6;aim107[chosen]=marks107[next]}
 const hint=focus107?'Ld or nearest · spare guns at ships':firing&&draft[chosen]===7?'2nd in arc · Ld or nearest':firing&&draft[chosen]===6?'Nearest wave · spare guns at ships':!firing&&request(chosen)===24?'Come to New Heading · 2 turns if distance allows · half guns':!firing&&request(chosen)===40?'Straight +4D6 · preview +14 · half guns':!firing&&request(chosen)===48?'Hold · fail → Half · half guns':!firing&&request(chosen)===32?'4+ save · half guns & launch':!firing&&request(chosen)===16?'Straight · reroll misses':coverPick[chosen]===7?'Assault boats · raids at End':coverPick[chosen]===6?'Fighters lead · paired bombs 3':patrol?'CAP: bottom row · guns: '+(draft[chosen]||'nearest'):firing?group.reload?group.reload+' · pick target':bay?.mine&&bay.loaded?'Mines hunt 10cm · pick gun target':torps?'T straight · rocks stop salvos':bay?.bays?'B pursues · hits first enemy':'Priority · other guns fire nearest':warning(group,draft[chosen]||0)?'Risk of exit • concedes VP':group.some(s=>s.hp&&crosses(B,s,course(s,draft[chosen]||0)))?'Rocks • test Ld or D6 hits':'Orders · failure stops checks'
 if(firing&&!patrol&&draft[chosen]&&box('nearest1413','Nearest',mid+bot(111+gap*2)+'margin-left:-40px;padding:7px 3px;',true,ice)){target1413(0);return}
 if(firing&&box('clear1412','Reset '+(chosen+1),mid+bot(111+gap*2)+(draft[chosen]&&!patrol?'margin-left:28px;':'')+'padding:7px 3px;',true,ice)){reset1412();return}
 box('help',`${chosen+1} · ${mark.name}${mark.cap?' · CAP '+mark.cap:''}${flags63(mark)?' · '+flags63(mark):''}   /   ${hint}`,mid+bot(20+gap*2)+'width:min(96%,670px);padding:5px 2px',false,ice)
 own.forEach((u,j)=>{
  const mine=u[0].weapons.some(w=>w.mine)
  const state=!live(u)?u.some(s=>s.fled)?'Out':'Lost':firing&&B.plans1312?.[j]?'Split':firing&&draft[j]===7?'Wave 2':firing&&draft[j]===6?'Waves':firing?coverPick[j]===7?'Raid':coverPick[j]===6?u[0].marine1279?'Bomb':'F+B':coverPick[j]?`CAP ${coverPick[j]}`:draft[j]?`→ ${draft[j]}`:'Nearest':warning(u,draft[j]||0)?'EXIT !':request(j)===24?['','','','','','P → S','S → P'][draft[j]]||(draft[j]===1?'P → P':'S → S'):courses[draft[j]||0]+(request(j)===40?' +':request(j)===48?' R':request(j)===16?' L':request(j)===32?' B':empty(u)?held[j]&8?' –':' ↻':'')
  if(box('g'+j,`${queue.includes(j)?'✓ ':''}${j+1} ${label(u)}${mine?' ✦':''}\n${state}`,bot(10+gap)+`left:calc(${j*20+.25}% - env(safe-area-inset-right) * ${j*.2});width:calc(19.5% - env(safe-area-inset-right) * .2);padding:3px 0`,true,!live(u)?'#807984':j===chosen?gold:ice)&&live(u)&&!draw&&chosen!==j){select1410(j);return}
 })
 const double257=!firing&&request(chosen)===24
 const legal=j=>double257?!mark.engine&&j<4:request(chosen)===40?j===0:mark.engine&&[1,2].includes(j)?false:!straight(chosen)||[0,3].includes(j)
 for(let j=0;j<5;j++){if(box('o'+j,firing?eligible(j)?`${j+1} ${label((patrol?own:enemy)[j])}`:`${j+1} —`:!legal(j)?'—':double257?['P → P','S → S','P → S','S → P'][j]:small&&j===2?'Stbd':courses[j],bot(6)+`left:calc(${j*16+.3}% - env(safe-area-inset-right) * ${j*.16});width:calc(15.5% - env(safe-area-inset-right) * .155);overflow:hidden;padding:9px 0` ,true,firing&&!eligible(j)?'#796e83':(patrol?coverPick[chosen]:draft[chosen]||0)===(double257?[1,2,5,6][j]:j+firing)?gold:'#ccbfcf'))if(firing?eligible(j):legal(j)){prioritize1411(chosen);if(patrol)coverPick[chosen]=j+1;else if(double257)draft[chosen]=[1,2,5,6][j];else if(firing)target1413(j+1);else {draft[chosen]=j+firing;if(!firing&&(j===4)!==(request(chosen)===48))held[chosen]=j===4?48:0}}}
 const leaving=!firing&&own.some((u,j)=>(!draw||j===chosen)&&warning(u,draft[j]||0));if(!leaving)retreat=false
 if(box('lock',retreat?'EXIT ✓':standard?(firing?'END FIRE':'END MOVE'):draw?'#'+(chosen+1)+' ✓':'LOCK ✓',bot(6)+'right:env(safe-area-inset-right);width:calc(19% - env(safe-area-inset-right) * .19);'+'padding-left:0;padding-right:0;font-size:11px;',true,ice)||h.homeKey185?.('go')){
 if(leaving&&!retreat){retreat=true;return}
 if(standard){const o=seat.online,a=Array.from(o.sequence1411||[]),i=index1397(B);while(a.length<=i)a.push(0);a[i]=queue.reduce((v,j,k)=>v|((k+1)<<(3*j)),0);o.sequence1411=a;const r=logbook();if(r)r.sequence1411=a}
 for(let j=0;j<5;j++)if(!draw||j===chosen)put1407(seat.online,'orders',index1397(B)*5+j,(draft[j]||0)+(firing?8*(coverPick[j]||0):0)+(held[j]||0)+(!firing?256*(air276[j]?.[0]||0):draft[j]===6?256*(all107.indexOf(aim107[j])+1):0))
 if(firing)for(let j=0;j<5;j++)if(!draw||j===chosen)for(let i=0;i<18;i++)put1407(seat.online,'more1313',(round1397(B)*5+j)*18+i,B.plans1312?.[j]?.[i+6]||0)
 if(firing)for(let j=0;j<5;j++)if(!draw||j===chosen)for(let i=0;i<6;i++)put1407(seat.online,'split1312',(round1397(B)*5+j)*6+i,B.plans1312?.[j]?.[i]||0)
 if(!firing)for(let j=0;j<5;j++)if(!draw||j===chosen)for(let i=1;i<=15;i++)put1407(seat.online,'air276',(round1397(B)*5+j)*15+i-1,air276[j]?.[i]||0)
 if(draw&&seat.online.steps391+1<(draw.total?.[side]??draw.seq.filter(a=>a.team===side).length)){seat.online.steps391++;patrol=false;retreat=false;record(B);h.play('clank',.7);return}
 seat.online.steps391=0;seat.online.count=turn+1;record(B);h.play('clank',.7)
 }
}
import {cabinet,showCabinet} from './cabinet.js'
let inCase=false
function medalsMenu84(h){
 if(!box('medals','MEDALS',canvas.height<540&&canvas.width>=600?'bottom:14px;left:14px;width:92px;':`bottom:calc(env(safe-area-inset-bottom) + 15px);left:${canvas.width<550?94:292}px;width:${canvas.width<550?76:105}px;`,true))return false
 h.clear();showCabinet(1);inCase=true;return true
}
let shelf109={maps:[],fleets:[],duels:[]},loaded109=false,writing109=false,page109='',notice109='',mask109=0,role109=0,proposal109=0,at109=0,custom109=true,defaults109=true,tab109=0
const clone109=x=>JSON.parse(JSON.stringify(x)),key109='tactica-workshop-109'
async function read109(){try{const data=await storage.read(key109);if(data)shelf109=JSON.parse(new TextDecoder().decode(data));loaded109=true}catch{notice109='Cannot read device library'}}
if(typeof storage!=='undefined')read109()
export async function copyEnemy1306(state,source,id=0){
 if(!source?.units?.length||state.copy188==='Saving…'||state.copied1306)return
 if(!loaded109||writing109){state.copy188='Library busy · retry';return}
 const b=clone109(source),k=id?'duels':'fleets'
 b.team=0;delete b.service;delete b.awards111;delete b.ldFirst
 const used=new Set([...shelf109.fleets,...shelf109.duels.map(x=>x.B)].map(f=>f.fleetTitle1002))
 const base=(id?options[id-1][0]:b.list.charAt(0).toUpperCase()+b.list.slice(1)).slice(0,12)
 let n=1;do{b.fleetTitle1002='Enemy · '+base+' '+n++}while(used.has(b.fleetTitle1002))
 b.copy1293='enemy:'+Date.now()+':'+time.now+':'+shelf109[k].length
 state.copy188='Saving…'
 await save109(k,id?{id,B:b}:b)
 state.copied1306=shelf109[k].some(t=>(t.B||t).copy1293===b.copy1293)
 state.copy188=state.copied1306?(id?'✓ Saved to Custom':'✓ '+b.fleetTitle1002):'Save failed · retry'
 if(state.copied1306)custom109=true
}
async function save109(k,v){if(!loaded109||writing109)return;writing109=true;const next=clone109(shelf109);(next[k]??=[]).unshift(clone109(v));try{await storage.write(key109,JSON.stringify(next));shelf109=next;notice109='Saved on this device';at109=0}catch{notice109='Save failed'}writing109=false}
function agreed109(a,b){return a.online.vote109===1&&b.online.vote109===1?(a.online.map109||b.online.map109):0}
let invited1380=null,private1255=0,choice1253=null,scene1254=0,size1254=1,angle1254=0,selected1254=null
const scenes1254=['fleet','engage','raid','blockade','bait','clash'],titles1254=['Fleet Battle','Fleet Engagement','The Raiders','Blockade Run','The Bait','Cruiser Clash']
function local1254(r,x,z){const c=Math.cos(r.rot||0),s=Math.sin(r.rot||0);return [c*x+s*z,c*z-s*x]}
const shapes1253=['rocks','cloud','rift','moon','small','medium','large']
let diameter1263=5
function globe1263(kind,d){const size=kind==='moon'||d<16?'small':d<26?'medium':'large';return {size,r:d/20,well:size==='large'?3:size==='medium'?1.5:1,hue:205}}
function encode1253(pieces){const codes=Array(96).fill(0);pieces.forEach((p,i)=>{const k=shapes1253.indexOf(p.kind==='planet'?p.size:p.kind);const d=Math.round(p.r*20),base=[0,0,0,5,12,20,29][k],hi=k<3?(k+1+8*((p.angle1254||0)+6*([1,1.5,2,2.5].indexOf(p.scale1254||1)))):!d||d===base?k+1:k===3&&d>31?8*(d-31):k+1+8*(k===6?d-25:d);codes[i]=hi*16777216+Math.round((p.x+8)*200)*4096+Math.round((p.z+8)*200)});return codes}
function read1253(o){const pieces=[];for(const n of o.chart1253||[]){if(!n)break;const hi=n>>>24,k=(hi&7)-1,idx=hi>>3,scale1254=[1,1.5,2,2.5][Math.floor(idx/6)]||1,angle1254=idx%6,x=((n>>>12)&4095)/200-8,z=(n&4095)/200-8;if(Math.abs(x)>6||Math.abs(z)>2.5)continue
 if(k<0||k>=3&&idx){const d=k<0?31+idx:k===6?25+idx:idx,kind=k<=3?'moon':'planet';if(!idx||d>50)continue;pieces.push({kind,x,z,...globe1263(kind,d),rot:0,a:d/20,b:d/20});continue}
 const r=[0,0,0,.25,.6,1,1.45][k];pieces.push({kind:k>3?'planet':shapes1253[k],x,z,angle1254,scale1254,rot:angle1254*Math.PI/6,a:r||(k===2?1:.75)*scale1254,b:r||(k===0?.5:.4)*scale1254,...(r?{r,hue:205,size:shapes1253[Math.max(4,k)]}:{})})}return pieces}
function preview1253(o){const p=read1253(o),width=Math.min(canvas.width*.76,canvas.height*.56),u=width/12;box('field1253','',`left:calc(50% - ${width/2}px);top:calc(45% - ${4*u}px);width:${width}px;height:${8*u}px;`,false,ice,'padding:0;background:#091425;');p.forEach((v,i)=>box('fieldpiece'+i,'',`left:calc(50% + ${(v.x-v.a)*u}px);top:calc(45% + ${(v.z-v.b)*u}px);width:${2*v.a*u}px;height:${2*v.b*u}px;`,false,gold,`transform:rotate(${v.rot}rad);border-radius:50%;padding:0;background:${({rocks:'#d69d66',cloud:'#79c4ff',rift:'#d495ff',moon:'#c4c3ce',planet:'#80dfbc'})[v.kind]};`))}
let chart186=null,filter186='',tool186=0
function table186(h){
 const g=h.g, small=canvas.width<700,available=Math.min(canvas.width-62,820),left=(canvas.width-available-40)/2
 const btn=(key,name,col,row,count,active=false)=>h.homeKey185?.(({exit:'menu',cycle:'craft',save:'speed',use:'go',multi:'alt',undo:'undo',size:'next',minus:'port',plus:'star',reset:'dis'})[key]||['o1','o2','o3','o4','o5','o6','aux0','aux1'][Number(key.slice(4))])||box('chart'+key,name,`left:${left+available*col/count}px;${row===0?'top:10px':'bottom:'+ (12+(row-1)*44)+'px'};width:${available/count-3}px;height:40px;`,true,active?gold:ice,`padding:0;font-size:${small?11:14}px;display:flex;justify-content:center;align-items:center;${active?'background:#503521;':''}`)
 const types=['rocks','cloud','rift','moon','planet','planet','planet','erase'],names=['Rocks','Dust cloud','Rift','Moon','Planet S','Planet M','Planet L','Erase']
 const maps=shelf109.charts||[],old=shelf109.maps
 const load=(pieces,index)=>{selected1254=null;if(index)scene1254=Math.max(0,scenes1254.indexOf(pieces[0]?.scenario1254));if(chart186)for(const q of chart186.pieces)for(const t of q.things)destroy(t);chart186={index,pieces:pieces.map(q=>{const v={...q};h.preview186(v);return v})};notice109=''}
 if(!chart186)load([],0)
 const clean=()=>chart186.pieces.map(({things,...q})=>({...q,scenario1254:scenes1254[scene1254]}))
 const close=()=>{h.chart1254([]);load([],0);chart186=null;page109='editor';notice109='';h.centre186()}
 const cursor=chart186.index
 if(btn('exit','‹ Editor',0,0,4)){h.chart1254([]);close();return true}
 if(btn('cycle',cursor?'Map '+cursor+' ↻':'Load ↻',1,0,4)){
 const i=(cursor+1)%(maps.length+old.length+1),v=i-maps.length-1;load(i===0?[]:v<0?maps[i-1]:Array.from({length:24},(_,j)=>old[v]&(1<<j)?{kind:'rocks',a:.72,b:.44,rot:0,x:(j%8-3.5)*1.42,z:Math.floor(j/8)*1.45-1.45,dims:'14 × 9cm'}:null).filter(Boolean),i)}
 if(btn('save','Save copy',2,0,4)){if(chart186.pieces.length)save109('charts',clean());else notice109='Place terrain first'}
 if(btn('use',chart186.pieces.length?'Use solo':'Random',3,0,4,true)){g.map109=chart186.pieces.length?clean():0;g.scen=g.chartScenario1254=scenes1254[scene1254];g.limit112=undefined;close();page109='';home110=false;return true}
 const cols=small?4:8
 names.forEach((name,i)=>{if(btn('type'+i,name,i%cols,small&&i<4?2:1,cols,tool186===i)){selected1254=null;tool186=i;if(i>=3&&i<=6)diameter1263=[5,12,20,29][i-3];notice109='' }})
 const remove=i=>{if(chart186.pieces[i]===selected1254)selected1254=null;for(const t of chart186.pieces.splice(i,1)[0].things)destroy(t)}
 if(btn('multi','Multiplayer',2,small?3:2,4,true)){if(scene1254&&scene1254!==5)notice109='Choose Fleet Battle or Cruiser Clash';else if(!chart186.pieces.length)notice109='Place terrain first';else if(chart186.pieces.length>96)notice109='Multiplayer · 96 features maximum';else{choice1253=clean();proposal109=16777216;close();page109='';home110=false;selecting=true;logbook().route=0;return true}}
 if(btn('undo','Undo last',0,small?3:2,4)&&chart186.pieces.length)remove(chart186.pieces.length-1)
 const field=tool186<3,scale=[1,1.5,2,2.5],hot=k=>h.homeKey185?.(k)
 const alter=(v,n,a)=>({...v,scale1254:n,angle1254:a,a:(v.kind==='rift'?1:.75)*n,b:(v.kind==='rocks'?.5:.4)*n,rot:a*Math.PI/6,dims:Math.round((v.kind==='rift'?20:15)*n)+' × '+Math.round((v.kind==='rocks'?10:8)*n)+'cm'})
 const valid=(v,skip)=>Math.abs(v.x)+(v.r||v.a)<=6&&Math.abs(v.z)<=2.49&&Math.abs(v.z)+(v.r||v.a)<=4&&!chart186.pieces.some(q=>q!==skip&&Math.hypot(v.x-q.x,v.z-q.z)<(v.r||v.a)+(q.r||q.a)+.05)
 const change=(n,a)=>{const old=selected1254;if(old&&chart186.pieces.includes(old)){const v=alter(old,n,a);if(!valid(v,old)){notice109='Not enough space';return}for(const t of old.things)destroy(t);Object.assign(old,v);h.preview186(old)}size1254=n;angle1254=a;notice109=''}
 if(tool186>=3&&tool186<=6){
  const row=small?3:2,delta=btn('minus','− 1 cm',2,row,8)?-1:btn('plus','+ 1 cm',3,row,8)?1:0
  if(delta){const d=diameter1263+delta,old=selected1254,kind=types[tool186],v=globe1263(kind,d)
   if(d<1||d>50)notice109='Diameter · 1 to 50 cm'
   else if(old&&!valid({...old,...v},old))notice109='Not enough space · kept '+diameter1263+' cm'
   else{diameter1263=d;notice109='';if(old){Object.assign(old,v);const t=old.things[0];if(t){t.at.y=-v.r*.33;t.size.x=t.size.y=t.size.z=2*v.r}}if(kind==='planet')tool186=d<16?4:d<26?5:6;h.play('click',.5)}
  }
  box('diam1263','Diameter '+diameter1263+' cm',`left:${left+available*.66}px;top:55px;width:${available*.34-3}px;height:35px;`,false,ice,'padding:6px 0;')
 }
 if(field&&btn('size','Size ×'+size1254,1,small?3:2,4))change(scale[(scale.indexOf(size1254)+1)%4],angle1254)
 if(field&&(box('rotate1254','Rotate '+angle1254*30+'°',`left:${left+available*.66}px;top:55px;width:${available*.34-3}px;height:35px;`,true,ice,'padding:6px 0;')||hot('star')))change(size1254,(angle1254+1)%6)
 if(box('scenario1254',titles1254[scene1254]+' ↻',`left:${left}px;top:55px;width:${available*.66-3}px;height:35px;`,true,gold,'padding:6px 0;')||hot('prior')){scene1254=(scene1254+1)%scenes1254.length;notice109=''}
 if(btn('reset','Clear',3,small?3:2,4))load([],0)
 const pt=h.tap186
 if(pt){const [x,z]=pt,kind=types[tool186],dist=q=>Math.hypot(x-q.x,z-q.z),rad=q=>q.r||q.a
 if(kind==='erase'){const i=chart186.pieces.findIndex(q=>dist(q)<=rad(q)+.18);if(i>=0)remove(i)}else{
 let v={x,z,kind,...(tool186>=3?globe1263(kind,diameter1263):{a:kind==='rift'?1:.75,b:kind==='rocks'?.5:.4,rot:0,dims:kind==='rift'?'20 × 8cm':kind==='rocks'?'15 × 10cm':'15 × 8cm'})}
 const pick=chart186.pieces.find(q=>dist(q)<(q.r?Math.max(.16,q.r):q.a))
 if(field)v=alter(v,size1254,angle1254)
 if(pick){selected1254=pick;tool186=pick.kind==='planet'?4+['small','medium','large'].indexOf(pick.size):types.indexOf(pick.kind);if(pick.r)diameter1263=Math.round(pick.r*20);size1254=pick.scale1254||1;angle1254=pick.angle1254||0;notice109='Selected · '+names[tool186]}
 else if(chart186.pieces.length>=24)notice109='24 features on the board'
 else if(Math.abs(x)+rad(v)>6||Math.abs(z)>2.49||Math.abs(z)+rad(v)>4)notice109='Use the centre · leave deployment clear'
 else if(chart186.pieces.some(q=>dist(q)<rad(v)+rad(q)+.05))notice109='Too close to another feature'
 else{selected1254=v;chart186.pieces.push(v);h.preview186(v);h.play('click',.5);notice109=''}
 }}
 h.chart1254(chart186.pieces);box('chartnote',notice109||(selected1254?'Selected · ':'Place · ')+(tool186>=4&&tool186<=6?'Planet · ':'')+names[tool186]+' · '+chart186.pieces.length+' placed',`left:${left}px;width:${available}px;top:94px;`,false,gold,'padding:3px;')
 return true
}

let card187=null, scope1249=null, browse1249=false, group1249=0, saves1249=false, side1249=0
function faction1249(h,id){const l=h.lists[id],k=l?.fac||(l?.side?'chaos':'imperial');return ({darkeldar:'DARK ELDAR',imperial:'NAVY',marines:'MARINES',rogue:'ROGUE TRADERS'})[k]||k.toUpperCase()}
let branch1282=null
function begin1249(g,id,choose=true){branch1282=null;g.library109=true;scope1249=id;browse1249=choose;group1249=at109=0;card187=null;custom109=defaults109=true;notice109=''}
async function remove187(target){
 if(writing109||!loaded109){notice109='Library busy · try again';return}
 writing109=true;const next=clone109(shelf109)
 if(target==='all'){next.fleets=[];next.duels=[]}else next[target[0]].splice(target[1],1)
 try{await storage.write(key109,JSON.stringify(next));shelf109=next;tab109=at109=0;notice109='Custom copies updated'}catch{notice109='Delete failed'}finally{writing109=false}
}
function check187(h,f){
 const a=h.scenarios187(f),id=id1291(f)||options.findIndex(q=>q[1]===f.list)+1
 const b=clone109(f);let why='Requires a duel list, five formations and a commander'
 if(id>12)why=reject1273(h,b,id,false,false);else if(id&&b.units.length===5&&b.cmd&&b.adm){b.rank=b.rank||0;why=b.units.some(u=>u.tk||u.up?.some(k=>k!=='mineSwap'&&k!=='champR263'&&k!=='champ263'))||b.rank>1||b.inq||b.cadia393?'Unsupported duel fittings':inspect(h,b).error||''}
 const cost1299=h.buildPts(f);if(cost1299!==1000)why=cost1299+' pts · '+Math.abs(cost1299-1000)+(cost1299>1000?' over':' short of')+' 1,000'
 a.push({title:'MULTIPLAYER DUEL',cap:1000,why});return a
}

function library109(h){const g=h.g,bb=g.build,short=canvas.height<490,gap=Math.min(54,(canvas.height-14)/9),y=(canvas.height-9*gap)/2,w=Math.min(canvas.width-66,510),x=Math.max(9,(canvas.width-w-46)/2)
 const pos=(i,t=0)=>`top:${y+i*gap}px;left:${x+(t===2?w*.51:0)}px;width:${t?w*.49:w}px;max-height:${gap-2}px;overflow:hidden;padding:${short?4:9}px 1px;`,tap=(k,l,i,t=0,c=ice)=>box('lib'+k,l,pos(i,t),true,c)
 h.refresh109();if(page109==='table186')return table186(h);h.clear();box('libbg','','inset:0;background:#080713ee;')
 if(page109==='replays188'){
 box('libhead','REPLAYS · THIS DEVICE',pos(1));for(const [i,name] of ['SINGLEPLAYER','MULTIPLAYER'].entries())if(tap('replay'+i,name,3+i)){page109='';browse188(name);return true}
 if(tap('back','‹ Title',7))page109='';return true}
 if(page109==='editor'){
 box('libhead','✦   EDITOR   /   DEVICE LIBRARY',pos(0));if(tap('fleet','FLEET LIBRARY',2)){page109='';h.editor();begin1249(g,'gothic',true)}
 if(tap('maps','CREATE MAP',3)){h.centre186();page109='table186'}
 if(tap('back','◂ TITLE',8)){page109='';home110=true};return true}
 const b=bb.lists[bb.side],hot=k=>h.homeKey185?.(k),label=id=>fleetNames1002[id]?.[1]||h.lists[id]?.name||'Fleet'
 if(g.pick1249){begin1249(g,b.list,!g.name1288);g.pick1249=false;if(g.name1288){g.name1288=false;start1288('fleets',b)}}
 if(naming1288)return name1288(pos)
 const faction=id=>faction1249(h,id)
 if(branch1282){
 const ids=Object.keys(h.lists).filter(id=>faction(id)===branch1282).sort((a,b)=>label(a).localeCompare(label(b))),pages=Math.ceil(ids.length/6)
 box('branch1282',branch1282+' · CHOOSE FLEET LIST',pos(0))
 for(const [i,id] of ids.slice(at109*6,at109*6+6).entries())if(tap('branch'+i,label(id),1+i)){branch1282=null;scope1249=id;at109=0;return true}
 if(pages>1&&tap('branchmore','NEXT · '+(at109+1)+' / '+pages,7))at109=(at109+1)%pages
 if(tap('back','◂ FACTIONS',8)){branch1282=null;browse1249=true;at109=0}return true}
 if(browse1249){
  const groups=[...new Set(Object.keys(h.lists).map(faction))].sort(),n=Math.ceil(groups.length/10)
  box('grouphead','CHOOSE FACTION   ·   '+(group1249+1)+' / '+n,pos(0))
  for(const [i,k] of groups.slice(group1249*10,group1249*10+10).entries())if(tap('group'+i,k,1+(i>>1),1+i%2,k===faction(scope1249)?gold:ice)||hot(['o1','o2','o3','o4','o5','o6','aux0','aux1','aux2','aux3'][i])){filter186=k;scope1249=null;at109=0;browse1249=false;branch1282=k;return true}
  if(n>1){if(tap('pr','◂ PREV',6,1)||hot('prior'))group1249=(group1249+n-1)%n;if(tap('ne','NEXT ▸',6,2)||hot('more'))group1249=(group1249+1)%n}
  if(tap('all','ALL FACTIONS',7)||hot('alt')){scope1249=null;filter186='';at109=0;browse1249=false}
  if(tap('back','◂ '+(scope1249?label(scope1249):filter186||'ALL'),8)||hot('undo'))browse1249=false
  return true
 }
 if(card187){
 const c=card187
 if(c.confirm){box('deletehead',c.confirm==='all'?'Delete ALL custom fleets?':'Delete this copy?\n'+c.name,pos(1)+'max-height:none;');box('deletetip','Permanent · defaults and maps are kept',pos(3));if(tap('cancel','Cancel',5,1))card187=c.confirm==='all'?null:{...c,confirm:null};if(tap('confirm','DELETE',5,2,'#ff9988')){remove187(c.confirm);card187=null}return true}
 box('detail',c.name+' · '+c.pts+' pts',pos(0));const good=c.a.filter(v=>!v.why),bad=c.a.filter(v=>v.why)
 if(c.view){const list=c.view===1?good:bad,n=Math.max(1,Math.ceil(list.length/4));box('which187',(c.view===1?'LEGAL':'NOT LEGAL')+' · role and points cap',pos(1));list.slice(c.page*4,c.page*4+4).forEach((v,j)=>box('entry'+j,v.title+' · '+v.cap+(v.why?'\n'+v.why:''),pos(2+j),false,v.why?'#ffc7af':ice,'padding:3px;font-size:12px;line-height:1.15;'));if(!list.length)box('empty187','None',pos(3));if(tap('prev','‹ '+(c.page+1)+' / '+n,6,1))c.page=(c.page+n-1)%n;if(tap('next','Next ›',6,2))c.page=(c.page+1)%n;if(tap('out','‹ Fleet',8))c.view=0;return true}
 const limits=[...new Set(good.map(v=>v.cap))].sort((a,b)=>a-b);box('caps187','Legal limits · '+(limits.join(' / ')||'none'),pos(1));if(tap('yes','Legal · '+good.length,2,1))c.view=1;if(tap('no','Not legal · '+bad.length,2,2))c.view=2;c.page=0
 if(tap('edit187',c.duel?'Edit duel fleet':'Open fleet',4)||hot('go')){card187=null;g.library109=false;if(c.duel){edit={id:c.duel,B:clone109(c.f),fromSave1293:!!c.target};wing=false;g.phase='scenario';g.scen=g.old109;g.edit109=false;g.build=null;selecting=true;logbook().route=4}else{c.f.fleetTitle1002=c.name;draft1293=null;bb.saved1293=!!c.target;bb.lists[bb.side]=clone109(c.f);bb.pick=bb.inspect1002=null;bb.resetScroll1002=true}return true}
 const shared1289=id1291(c.f)||options.findIndex((o,i)=>common1289(i+1)&&o[1]===c.f.list)+1
 if(g.edit109&&!c.target&&!c.duel&&shared1289&&c.name===fleetName(shared1289)&&tap('shared1289','Edit duel fleet',5)){edit={id:shared1289,B:roster(0,shared1289)};card187=null;g.library109=false;wing=false;g.phase='scenario';g.scen=g.old109;g.edit109=false;g.build=null;selecting=true;logbook().route=4;return true}
 if(c.target&&!c.duel&&c.pts!==1000)box('gap1299','Duel · '+Math.abs(c.pts-1000)+(c.pts>1000?' pts over':' pts short of')+' 1,000',pos(3),false,'#ffc7af')
 if(c.target&&tap('duplicate1297','Duplicate fleet',7))start1288(c.duel?'duels':'fleets',c.f,null,true)
 if(g.edit109&&c.target&&c.f.copy1293&&(c.duel||c.pts===1000))box('autosave1296','Edits save to this copy',pos(3),false,ice)
 if(g.edit109&&!c.target)box('copyNote1293','First edit saves a custom copy',pos(6),false,ice)
 if(c.target&&tap('rename1288','Rename fleet',5))start1288(c.target[0],c.f,c.target)
 if(c.target&&tap('del187','Delete this copy',6,0,'#ffac92'))c.confirm=c.target
 if(tap('out','‹ Fleet library',8)||hot('undo'))card187=null;return true
 }
 const toggle=(k,name,on,t)=>tap(k,(on?'☑  ':'☐  ')+name,0,t,on?gold:ice)
 if(toggle('c','Custom',custom109,1)){custom109=!custom109;at109=0;notice109=''}
 if(toggle('d','Defaults',defaults109,2)){defaults109=!defaults109;at109=0;notice109=''}
 const rows=[]
 if(custom109)shelf109.fleets.forEach((f,i)=>rows.push([f.fleetTitle1002||fleetNames1002[f.list]?.[0]||label(f.list),f.list,()=>clone109(f),'Copy '+(shelf109.fleets.length-i),['fleets',i]]))
 if(custom109)shelf109.duels.forEach(({B,id},i)=>rows.push([B.fleetTitle1002||fleetName(id),B.list,()=>clone109(B),'Duel copy '+(shelf109.duels.length-i),['duels',i],id]))
 if(defaults109)options.slice(0,12).forEach((o,i)=>!common1289(i+1)&&rows.push([o[4],o[1],()=>roster(0,i+1),'Duel',null,i+1]))
 if(defaults109){
  const groups=new Map();
  for(const id in h.lists){const branch=h.treeOf(id).join('/');if(!groups.has(branch))groups.set(branch,[]);groups.get(branch).push(id)}
  for(const lists of groups.values())for(const id of lists){
   rows.push([fleetNames1002[id]?.[0]||label(id),id,()=>h.defaults(id),''])
   for(const [k,name,n=1] of h.owners)if(k===id&&name!==fleetNames1002[id]?.[0])rows.push([name,id,()=>h.ownerFleet(bb.side,id,n),''])
  }
 }
 if(scope1249)filter186=faction(scope1249)
 for(let j=rows.length-1;j>=0;j--)if(scope1249?rows[j][1]!==scope1249:filter186&&faction(rows[j][1])!==filter186)rows.splice(j,1)
 const order=r=>r[1]===scope1249?0:1,kind=r=>r[4]?0:r[5]?2:1
 rows.sort((a,b)=>order(a)-order(b)||faction(a[1]).localeCompare(faction(b[1]))||label(a[1]).localeCompare(label(b[1]))||kind(a)-kind(b)||a[0].localeCompare(b[0]))
 const pages=Math.ceil(rows.length/4);if(!pages||!Number.isFinite(at109))at109=0;else at109%=pages
 for(let i=0;i<4;i++){
  const r=rows[at109*4+i];if(!r)continue
  const [name,id,get,origin,target,duel]=r,f=get();f.team=bb.side
  const sub=(filter186||label(id).toUpperCase().includes(faction(id))?'':faction(id)+' · ')+label(id)+' · '+(duel&&duel<=12?inspect(h,f).total:h.buildPts(f))+' pts'+(origin?'   ·   '+origin:'')
  const look=`height:${gap-4}px;padding:0 4px;display:flex;align-items:center;justify-content:center;line-height:1.32;font-size:${Math.min(15,Math.floor((gap-5)/2.8),Math.max(10,Math.floor(w/Math.max(24,sub.length*.62))))}px;background:linear-gradient(105deg,#211927,#312334,#191622);color:#ffe4ad;`
  if(box('libfleetrow'+i,name+'\n'+sub,pos(i+1),true,gold,look)||hot("o"+(i+1))){
   card187={name,f,target,duel:g.edit109?duel:null,pts:duel&&duel<=12?inspect(h,f).total:h.buildPts(f),a:check187(h,f)};return true

  }
 }
 if(!pages)box('none109',custom109?'No saved fleets in this selection.\nTick Defaults to start from a fleet.':'Tick Custom or Defaults to show fleets.',pos(2)+'max-height:none;')
 if(pages>1){if(tap('pr','◂   '+(at109+1)+' / '+pages,5,1)||hot('prior'))at109=(at109+pages-1)%pages;if(tap('ne','NEXT ▸',5,2)||hot('more'))at109=(at109+1)%pages}
 if(tap('save','SAVE NEW   ·   '+label(b.list)+'   /   '+h.buildPts(b),6,g.edit109?1:0,gold)){if(b.service)notice109='Select a non-campaign fleet';else start1288('fleets',b,null,true)}
 if(g.edit109&&tap('delete187','Delete all custom',6,2,'#ffad92'))card187={confirm:'all'}
 if(tap('back','◂ KEEP EDITING',8,1)||hot('undo'))g.library109=false;if(tap('out',g.edit109?'EDITOR':'LIST RULES',8,2)){g.library109=false;if(g.edit109){g.edit109=false;g.phase='scenario';g.scen=g.old109;g.build=null;page109='editor'}else bb.pick={exp:h.treeOf(b.list)[0]}}
 if(tap('fac',notice109||((scope1249?label(scope1249):filter186||'ALL')+' ▾'),7)||hot('alt')){notice109='';browse1249=true;group1249=0}return true}
// Display names only: old device copies still use their original list keys.
let home110=true,cleared1275=null
function front110(h){
 h.clear();h.refresh109()
 const W=canvas.width,H=canvas.height,tall=W/H<.94,w=Math.min(tall?W-70:W*.45,640,tall?H*.52:H*1.06),x=tall?(W-w-40)/2:Math.max(22,W*.055),y=tall?Math.min(H*.47,H-w*.36-3*Math.max(46,w*.161)-22):(H-w*.92)/2
 function element(key,txt,st,btn=false){
  drawn.add(key);let el=ui[key];if(!el)el=ui[key]=spawn(btn?{style:hide,press:{}}:{style:hide})
  const css='position:absolute;z-index:42;text-align:center;white-space:nowrap;font-family:Georgia,serif;'+st
  if(el.style!==css)el.style=css;if(el.text!==txt)el.text=txt;return btn&&(globalThis.deckPress1046(el)||(!preferences181&&quick185.includes(key)&&h.homeKey185?.(key==='replays188'?'aux0':'o'+(quick185.indexOf(key)+1))))
 }
 if(preferences181){preferences181=settings181(element,h);return true}
 const quick185=['gate1100','gate1101','gate1102','honour0','honour1','prefs181','replays188'];
 const plate=tall?Math.min(W*1.08,H*.55):Math.min(W*.584,H*1.105)
 element('void110','','inset:0;background:#080f1c url("cdn/value.d7a48b3629234652f2416dd014fee01de05e6c273289543c78454af92f6f47ab.webp") '+(tall?'center top':'right center')+' / '+plate+'px auto no-repeat;pointer-events:none;')
 element('shade110','','inset:0;pointer-events:none;background:linear-gradient('+(tall?'transparent 34%,#080f1c 49%':'90deg,#090e19,#080f1c '+(100-plate/W*100)+'%,transparent '+(100-plate/W*86)+'%')+');')
 const row=(off,size)=>`left:${x}px;top:${y+w*off}px;width:${w}px;font-size:${size*w}px;line-height:1.15;color:#f8d693;text-shadow:0 2px 7px black;`
 element('bf110','BATTLEFLEET',row(.04,.118)+'font-weight:bold;letter-spacing:.018em;color:#fff0cb;')
 element('tag110','Void warfare in the grimdark future',row(.245,.04)+'color:#ebddd1;font-style:italic;')
 const step=Math.min(78,H*.16,(H-(y+w*.36)-6)/5,Math.max(46,w*.161)),base=y+w*.36
 for(let i=0;i<3;i++){
  const bw=w*(i===2?.36:.74),bh=step*.83
  const book1392=i===1&&logbook(),rescue1392=book1392?.privateMatch&&book1392.foe&&lostParty1392(book1392,me,having('signal'))
  const offer1415=book1392&&!book1392.foe&&[...having('online')].find(q=>seatFor1391(q,me))
  if(element('gate110'+i,['SINGLE PLAYER',offer1415?'JOIN DUEL':rescue1392?'REJOIN PRIVATE':'MULTIPLAYER','EDITOR'][i],`left:${x+(i===2?w*.13:(w-bw)/2)}px;top:${base+i*step}px;width:${bw}px;height:${bh}px;font-size:${Math.max(13,bh*.32)}px;line-height:${bh-2}px;letter-spacing:.12em;font-weight:bold;color:#ffebbe;border:1px solid #c49551;background:linear-gradient(90deg,#151f31,#213046,#151f31);box-shadow:0 3px 14px #000a,inset 0 0 0 3px #100c17,inset 0 0 0 4px #896437;text-shadow:0 2px 4px black;&:hover{filter:brightness(1.45);}&:active{transform:scale(.97);}`,true)){
   h.play('click',.6);home110=false
   if(i===1){selecting=true;mineTab=false;const r=logbook();if(r)r.route=0;if(offer1415){role109=2;r.route=2;private1255=0;pick1391(offer1415)}else if(rescue1392)private1255=3}
   if(i===2){page109='editor';notice109=''}
  }
 }
 if(element('training586','LEARN',`left:${x+w*.51}px;top:${base+2*step}px;width:${w*.36}px;height:${step*.83}px;line-height:${step*.83-2}px;font-weight:bold;font-size:${Math.max(13,step*.26)}px;letter-spacing:.12em;color:#ffdf93;border:1px solid #c49551;background:#27202b;`,true)){home110=false;h.play('click',.6);h.school586()}
 if(element('replays188','REPLAYS',`left:${x+w*.51}px;top:${base+4*step}px;width:${w*.36}px;height:${step*.86}px;line-height:${step*.86}px;font-size:13px;letter-spacing:.12em;color:#efdaab;background:#101928;border:1px solid #896437;`,true))page109='replays188'
 if(element('prefs181','SETTINGS',`left:${x+w*.13}px;top:${base+4*step}px;width:${w*.36}px;height:${step*.86}px;line-height:${step*.86}px;font-size:13px;letter-spacing:.12em;color:#efdaab;background:#101928;border:1px solid #896437;`,true)){preferences181=true;h.play('click',.6)}
 for(let i=0;i<2;i++)if(element('honour'+i,i?'MEDALS':'TROPHIES',`left:${x+w*(.13+.38*i)}px;top:${base+3*step}px;width:${w*.36}px;height:${step*.86}px;line-height:${step*.86}px;font-size:13px;font-weight:bold;color:${i?'#9ae4ff':'#ffdb90'};border:1px solid #866848;background:#101928;`,true)){showCabinet(i);inCase=true}
 return true
}
// Private copy-on-edit. Observe the working roster, never the catalogue object.
let draft1293=null
const identity1293=b=>JSON.stringify([b.list,b.change1285||0,b.units.map(u=>[u.ships,u.up||[],u.tk||null]),b.rank||0,!!b.cmd,b.adm,b.inq,b.pack,b.wings,b.siege60,b.cadia393,b.mek,b.extra5,b.units.map(u=>[u.web138,u.fit,u.rr])])
function track1293(h){
 const bb=h.g.build,d=edit&&!edit.clash1271?edit:null,b=d?d.B:h.g.edit109&&bb?bb.lists[bb.side]:null
 if(!b||draft1293?.holder!==(d||bb)){if(bb)bb.savedName1294=null;draft1293=null;return}
 const r=draft1293;if(!d&&r.source!==b){draft1293=null;bb.saved1293=false;return}
 const sig=identity1293(b);if(sig!==r.sig){r.sig=sig;r.dirty=true}
 if(!d)bb.savedName1294=r.failed?'Save failed':r.dirty||writing109?'Saving…':r.active?'Saved · '+r.name:null
 if(!r.dirty)return
 const k=r.kind
 if(!r.name){let i=1;const taken=new Set([...shelf109.fleets,...shelf109.duels.map(v=>v.B)].map(f=>f.fleetTitle1002));for(const q of pending1301.values())taken.add(q.r.name);if(inflight1301)taken.add(inflight1301.r.name);do{const suffix=' · '+i++;r.name=r.base.slice(0,24-suffix.length)+suffix}while(taken.has(r.name))}
 b.fleetTitle1002=r.name;b.copy1293=r.key;r.dirty=false;r.failed=false
 pending1301.set(r.key,{r,v:clone109(b),id:d?.id});flush1301()
}
const pending1301=new Map()
let inflight1301=null
function flush1301(){
 if(!loaded109||writing109||!pending1301.size)return
 const q=pending1301.values().next().value,{r,v,id}=q,k=r.kind
 pending1301.delete(r.key)
 const next=clone109(shelf109),row=k==='duels'?{id,B:v}:v
 const i=next[k].findIndex(t=>(t.B||t).copy1293===r.key)
 if(i>=0)next[k][i]=row
 else if(!r.active)next[k].unshift(row)
 else return
 writing109=true;inflight1301=q
 storage.write(key109,JSON.stringify(next)).then(()=>{shelf109=next;r.active=true;r.failed=false;notice109='Saved · '+r.name;custom109=true;at109=0},()=>{r.failed=true;notice109='Save failed · use Name & Save'}).finally(()=>{writing109=false;inflight1301=null;flush1301()})
}
function follow1293(h){
 const bb=h.g.build,d=edit&&!edit.clash1271?edit:null,holder=d||(h.g.edit109&&bb),b=d?d.B:holder&&!h.g.library109?bb.lists[bb.side]:null
 if(!b||draft1293?.holder===holder)return
 const k=d?'duels':'fleets',base=b.fleetTitle1002||(d?fleetName(d.id):fleetNames1002[b.list]?.[0])||'Custom'
 if(d?.fromSave1293||b.copy1293||(!d&&bb.saved1293)){
 // Only continue autosaving an existing copy-on-edit draft, never an older manual save.
 if(!b.copy1293||!shelf109[k].some(v=>(v.B||v).copy1293===b.copy1293))return
 draft1293={holder,source:b,kind:k,base,name:base,list:b.list,sig:identity1293(b),key:b.copy1293,active:true};return
 }
 draft1293={holder,source:b,kind:k,base,list:b.list,sig:identity1293(b),key:base+':'+Date.now()+':'+time.now+':'+shelf109[k].length}
}
export function duel(h,dt){sync1399(h,!!room.build);flush1301();track1293(h);const result=run1293(h,dt);follow1293(h);globalThis.duelControls=!!(result&&battle);return result}
function run1293(h,dt){
 key1276=h.homeKey185
 const guest1415=logbook();if(guest1415&&page.invited&&guest1415.inviter1415!==page.invited)guest1415.inviter1415=page.invited
 const clear=h.clear
 h.clear=()=>{const boxes=globalThis.bfgBoxes;if(cleared1275?.boxes===boxes&&cleared1275?.n===boxes?.length&&cleared1275?.g===h.g)return;clear();cleared1275={boxes,n:boxes?.length,g:h.g}}
 if(!seat&&(h.g.library109||page109==='editor'||h.g.phase==='build'&&!h.g.prompt||selecting&&logbook()?.route===4)&&h.homeKey185?.('menu')){
  naming1288=null;edit=card187=null;wing=browse1249=selecting=false;page109='';home110=true;if(logbook())logbook().route=0;h.exitYard1250();h.clear();drawn.clear();retire1336();return true
 }
 refresh664()
 if(h.g.home225&&!seat){home110=true;page109="";selecting=false;card187=null;h.g.home225=false;h.clear()}
 drawn.clear();if(inCase){if(cabinet(box))inCase=false}
 const playing=drawn.size?true:home110&&h.menu&&!seat&&!selecting&&!page109&&!globalThis.bfgBench?front110(h):(page109||h.g.library109)?library109(h):connect(h,dt)
 retire1336()
 if(!playing||page109==='table186'||battle||h.g.phase==='build'&&!h.g.library109)cleared1275=null
 return playing
}
function connect(h,dt){
 if(!me)return false
 if(seat&&!seat.online){exit(h,true);selecting=false;home110=false;h.clear();return true}
 if(!seat){if(selecting&&!h.menu){h.clear();return true}if(!h.menu)return false
 const r=logbook(),clockReceipt=unreadClock(r)
 if(clockReceipt){
  box('clockReceipt',clockReceipt,'left:10%;width:80%;top:38%;')
  if(box('receiptOK','RETURN TO DUELS','left:20%;width:60%;top:53%;',true,ice)){r.noticeSalt=0;r.noticeAgainst=0;r.noticeElo=0;selecting=true}
  return true
 }
 if(!selecting&&medalsMenu84(h))return true
 if(!selecting&&box('editor109','◂ TITLE',`top:calc(env(safe-area-inset-top) + 6px);right:calc(env(safe-area-inset-right) + 8px);width:78px;padding:6px;`,true)){home110=true;h.clear();return true}
 const rival=r?.foe&&[...having('online')].find(q=>q.player&&q.player!==me&&!q.online.quit&&q.online.salt===r.foe&&q.online.foe===r.salt&&q.online.rules391===r.rules391&&same1407(q.online,r)&&(q.online.variant1278||0)===(r.variant1278||0)&&!!q.online.clash1271===!!r.clash1271&&!!q.online.short1270===!!r.short1270&&q.online.privateMatch===r.privateMatch&&(!r.privateMatch||allowed1414({player:me,online:r},{player:q.player,online:q.online})))
 // A completed clock is a receipt, never an invitation to replay the battle.
 const receipt=priorClockResult(r)
 if(receipt){
  if(!acceptClock(r,receipt,recordOf(me),h.lists?.[options[r.list-1]?.[1]]))return false
  selecting=true;home110=false;h.clear();return true
 }
 // Both clients may have disconnected: each player's own order log survives the live seat.
 const otherLog=!rival&&r?.foe&&[...having('signal')].find(q=>q.player&&q.player!==me&&q.signal.salt===r.foe&&q.signal.foe===r.salt&&q.signal.side!==r.side&&q.signal.rules391===r.rules391&&same1407(q.signal,r)&&(q.signal.variant1278||0)===(r.variant1278||0)&&!!q.signal.clash1271===!!r.clash1271&&!!q.signal.short1270===!!r.short1270&&q.signal.privateMatch===r.privateMatch&&(!r.privateMatch||allowed1414({player:me,online:r},{player:q.player,online:q.signal})));
 const rejoin1392=!selecting&&!rival&&!otherLog&&r?.privateMatch&&r.foe&&lostParty1392(r,me,having('signal'))
 if(!selecting&&!box('open',rival||otherLog?'RESUME':rejoin1392?'REJOIN':canvas.height<540||canvas.width<550?'MULTI':'MULTIPLAYER',canvas.height<540&&canvas.width>=600?'top:49px;right:calc(env(safe-area-inset-right) + 122px);padding:7px;width:78px;font-size:11px;':`bottom:calc(env(safe-area-inset-bottom) + 15px);left:calc(env(safe-area-inset-left) + ${canvas.width<550?12:110}px);width:${canvas.width<550?78:176}px;padding:13px 1px`,true,ice))return false
 if(rejoin1392){private1255=3;r.route=0;partyPage1274=0}
 if((otherLog||rival)&&private1255===3)private1255=0
 if(otherLog&&options[r.list-1]&&unpack(h,r,0,true)&&options[otherLog.signal.list-1]&&unpack(h,otherLog.signal,1,true)){
  seat=spawn({player:me,online:restoreCaptain(r)});selecting=false;edit=null;wing=false;h.clear();return true
 }
 if(rival&&(!r.list||options[r.list-1]&&unpack(h,r,0,true))&&(!rival.online.list||options[rival.online.list-1]&&unpack(h,rival.online,1,true))){selecting=false;edit=null;wing=false;
 seat=spawn({player:me,online:restoreCaptain(r,rival)})
 h.clear();battle=r.side?make(rival,seat,h):make(seat,rival,h);return true
 }
 if(!selecting){selecting=true;mineTab=false;h.clear()}
 box('back1340','','inset:0;width:100%;height:100%;',false,ice,'z-index:18;background:radial-gradient(ellipse at top,#221a32,#090711 74%);border:none;border-radius:0;')
 const [sx,sy,sw,sh]=canvas.safeArea||[0,0,canvas.width,canvas.height],short=sh<490,gap=Math.min(58,(sh-8)/8),y=sy+(sh-8*gap)/2,w=Math.min(sw-14,canvas.width-60,760),x=sx+Math.max(5,(sw-w-46)/2)
 const pos=(i,tab=0)=>`top:${y+i*gap}px;left:${x+(tab===2?(w+6)/2:0)}px;width:${tab?(w-6)/2:w}px;--duel-row:1;`
 let choice=null,chosen1304=edit?.B?.fleetTitle1002
 if(!r){box('link1414','Waiting for your captain record',pos(3));if(box('cancel','◂ TITLE',pos(6),true)){selecting=false;home110=true}return true}
 if(r.route===3){
 const names=['Chaos','Imperial Navy','Mechanicus','Necrons','Eldar','Dark Eldar','Tau','Tyranids','Orks','Marines','Rogue Traders','Inquisition'],i=Math.floor(leaf/3),r=recordOf(me)
 box('title',`CAMPAIGN HONOURS   ·   ${leaf+1}/36\nCommanding ${names[i]}`,pos(0))
 for(let j=0;j<4;j++){const n=leaf*4+j,k=Object.keys(campaigns)[n],won=r?.flags[citations.indexOf(k)];box('hon'+j,`${won?'★':'◇'}  ${campaigns[k]}  ·  vs ${names[n%12]}`,pos(j+2),false,won?gold:ice)}
 if(box('prev','◂ Previous',pos(6,1),true))leaf=(leaf+35)%36
 if(box('next','Next ▸',pos(6,2),true))leaf=(leaf+1)%36
 if(box('cancel','◂ BACK',pos(7),true))logbook().route=0
 return true
 }
 if(!logbook().route){
 const party=me.party?.id, stats=recordOf(me)
 if(private1255===3){
  const prior=rejoin1392||lostParty1392(r,me,having('signal'))||otherLog||rival
  const paired=prior&&(r.direct1414===prior.player||party&&prior.player.party?.id===party)
  box('privateTitle','REJOIN PRIVATE · '+scenario391(r),pos(0))
  box('privateSteps',!prior?'Waiting for your original rival in this room':paired?'Waiting for matching orders':'Rejoin your rival’s party to resume',pos(1),false,ice)
  if(!prior){if(box('room1255','INVITE TO ROOM',pos(3),true))open('spawn:invite')}
  else if(!paired&&box('party12550','JOIN PARTY · '+(prior.player.name||'Captain'),pos(3),true,ice))open('spawn:party/add/'+prior.player)
  box('explain1255','Locked orders kept · resumes when both records match',pos(5),false,ice)
  if(box('cancel','◂ BACK',pos(7),true)||h.homeKey185?.('menu'))private1255=0
  return true
 }
 if(private1255){
 const others=[...having('signal')].filter(q=>q.player&&q.player!==me),ready=party&&others.some(q=>q.player.party?.id===party),host=private1255===1,hot=k=>h.homeKey185?.(k)
 box('privateTitle',host?'HOST PRIVATE':'JOIN PRIVATE',pos(0))
 if(host){
  const pageCount=Math.max(1,Math.ceil(others.length/3));partyPage1274%=pageCount
  box('privateSteps','Choose a captain in this room · no party needed',pos(1),false,ice)
  if(box('room1255','INVITE TO ROOM',pos(2),true))open('spawn:invite')
  for(const [i,q] of others.slice(partyPage1274*3,partyPage1274*3+3).entries()){
   const paired=party&&q.player.party?.id===party
   if(box('party1255'+i,'HOST FOR '+(q.player.name||'Captain'),pos(3+i),true,paired?gold:ice)){
    {invited1380=q.player;role109=1;private1255=0;logbook().route=2;host391=null;format1270=-1;untimed=false;rule391=5;confirm391=false;edit=null;wing=mineTab=false}
   }
  }
  if(pageCount>1&&box('partyMore1274','Next · '+(partyPage1274+1)+' / '+pageCount,pos(6),true))partyPage1274=(partyPage1274+1)%pageCount
  if(box('cancel','◂ BACK',pos(7),true)||hot('menu'))private1255=0
  return true
 }
 role109=2;private1255=0;r.route=2;host391=null;return browse391(pos)
 }
 box('title',`FLEET DUEL   /   ELO ${rating()}\n${winLine(stats)}`,pos(0),false,gold,"padding:2px;line-height:1.15;")
 for(let i=0;i<4;i++)if(box('role'+i,['Host public','Join public','Host private','Join private'][i],pos(1+Math.floor(i/2),1+i%2),true,ice)||h.homeKey185?.("o"+(i+1))){if(i===2){private1255=0;partyPage1274=0;invited1380=null;role109=1;r.route=2;host391=null;format1270=-1;untimed=false;rule391=5;confirm391=false;edit=null;wing=mineTab=false}else if(i>=2&&(!party||![...having('signal')].some(q=>q.player&&q.player!==me&&q.player.party?.id===party)))private1255=i-1;else{host391=null;format1270=-1;untimed=false;rule391=5;confirm391=false;edit=null;wing=false;mineTab=false;role109=1+i%2;logbook().route=i>=2?2:1}}
 const reserved1391=[...having('online')].filter(q=>seatFor1391(q,me)).sort((a,b)=>Number(sameParty1391(me,b.player))-Number(sameParty1391(me,a.player))||a.online.since-b.online.since)[0]
 if(r?.foe&&r.privateMatch&&!rival&&!otherLog){if(box('recover1324','REJOIN PRIVATE · '+scenario391(r),pos(3),true,gold)||h.homeKey185?.('o5')){private1255=3;partyPage1274=0}}else if(reserved1391&&!r?.foe){const t=reserved1391,paired=sameParty1391(me,t.player)
 if(box('reserved1391','JOIN '+(t.player.name||'Captain')+'\n'+scenario391(t.online)+' · '+cap1278(t.online)+' pts',pos(3),true,gold)||h.homeKey185?.('o5')){
 {role109=2;logbook().route=2;private1255=0;pick1391(t)}
 }
 }else box('maphelp1273',proposal109?'Editor map ready · host its scenario':'Host selects map after scenario',pos(3),false,ice)
 box('how',(carrier()?'Heretek’s Virus':'No infection')+(r?.foe&&r.privateMatch?' · Return to the same room to resume':' · Private seats by name in this room'),pos(4))
 if(box('book','CAMPAIGN HONOURS',pos(5),true)||h.homeKey185?.('o6'))logbook().route=3
 if(box('cancel','◂ TITLE',pos(6),true)||h.homeKey185?.('menu')){selecting=false;home110=true}
 }else if(logbook().route!==4&&role109===2&&(!host391?.online||host391.online.role109!==1||host391.online.pending1415||host391.online.privateMatch!==(logbook().route===2)||host391.online.privateMatch&&(host391.online.reserved1380?host391.online.reserved1380!==me:!sameParty1391(me,host391.player))||host391.online.peer||host391.online.foe||host391.online.quit||host391.online.rules391!==rule391)){edit=null;return browse391(pos)}
 else if(logbook().route!==4&&!confirm391){
 if(format1270<0){picker1273='';
 browse1399(pos,gap)
 return true}
 const sheet=by1399.get(format1270);if(format1270>=20&&!sheet){host391=null;format1270=-1;return true}
 const selected=current1278()
 const titlePosition=pos(0).replace(`width:${w}px`,`width:${w-68}px`)
 box('title','2   /   '+scenario391(selected).split(' · '+label1407(limit1407(selected)))[0]+' · '+cap1278(selected)+' pts',titlePosition,false,gold,`height:${gap-5}px;overflow:hidden;`)
 if(!picker1273||!['maps','orders'].includes(picker1273)){
  h.reference?.(referenceSheet(selected),'duel pick',`top:${y}px;left:${x+w-62}px;width:62px;height:${gap-5}px;`)
 }
 const maps=(shelf109.charts||[]).map((q,i)=>({q,name:'Saved '+(i+1)})).filter(r=>compatible1273(r.q,format1270))
 if(compatible1273(choice1253,format1270)&&!maps.some(r=>r.q===choice1253))maps.unshift({q:choice1253,name:'Editor'})
 const offer=maps.find(r=>r.q===choice1253)
 if(picker1273==='maps'||picker1273==='orders'){
 const orders=picker1273==='orders',rows=orders?[5,1,2,3,0].map(id=>({name:(id===rule391?'✓  ':'')+modes391[id],id})):[{name:'Random'},...maps],pages=Math.ceil(rows.length/5);page1273%=pages
 rows.slice(page1273*5,page1273*5+5).forEach(({name,q},i)=>{if(box('pick1273'+i,name+(q?' · '+q.length+' features':''),pos(i+1),true,ice)){if(orders)rule391=rows[page1273*5+i].id;else{choice1253=q||null;proposal109=q?16777216:0}picker1273=''}})
 if(pages>1&&box('more1273','Next · '+(page1273+1)+' / '+pages,pos(6),true))page1273=(page1273+1)%pages
 if(box('cancel','◂ BACK',pos(7),true))picker1273='';return true}
 if(sheet?.k==='rescue'){
 box('rescue1404','Guest first in Standard · steer the centre flagship out the gold short edge',pos(3),false,gold)
 box('loss1404','Destroyed or wrong exit: host earns double its value. Highest VP wins.',pos(4),false,ice)
 box('cap1404','Unrated · flagship group has no special orders in round one',pos(5))
 }else if(sheet?.k==='breaker'){
 box('line1403','Host moves first in Standard · destroy all five platforms AND exit a capital at gold',pos(3),false,gold)
 box('hold1403','Guest: hulls auto-trimmed to 850 + five platforms sharing LINE orders',pos(4),false,ice)
 box('rule1403','Unrated · guest wins if still holding at battle end. Fleet VP do not decide.',pos(5))
 }else if(sheet?.k==='blockade'){
 box('run1402','Host runs · guest blocks in random thirds\nStandard rolls first captain',pos(3),false,gold)
 box('vp1402','Host exits gold edge: full ship VP, quarter if crippled. Fleet VP also count.',pos(4),false,ice)
 box('rule1402','Unrated adaptation · 1,000 each instead of solo’s 500 vs 1,000',pos(5))
 }else if(sheet?.k==='convoy'){
 box('convoy1400','Guest escorts 10 freighters · host raids\n1,000 each · Standard: guest first',pos(3),false,gold)
 box('exit1400','Gold edge +100 each · other exits or losses +50 to raiders. Fleet VP also count.',pos(4),false,ice)
 box('end1400','Unrated · ends with last cargo or turn limit\nGuest: 3 combat commands + 2 cargo groups',pos(5))
 }else if(format1270>=20){
 box('draft1399',(sheet.n?'BUILD DRAFT':'DUEL ADAPTATION')+' · Unrated\n1,000 each · fleet VP only · '+(sheet.first?'guest':'host')+' first in Standard',pos(3),false,gold)
 box('sub1399','Solo reference only · special fleets and objectives not automated here.\n'+sheet.sub,pos(4).replace('--duel-row:1;',''),false,ice,`height:${gap*2-6}px;overflow-y:auto;pointer-events:auto;display:block;font-size:12px;line-height:1.15;padding:4px;`)
 }else if(format1270===3)box('beaconrule1278','Hold within 15 cm uncontested · +1 per round\nFirst to 10 or most at the turn limit',pos(5));else if(role109===1&&format1270!==7&&box('map1273','Map · '+(offer?.name||'Random')+' ▾',pos(5),true,ice)){picker1273='maps';page1273=0}
 if(role109===2&&format1270<20&&format1270!==3)box('hostmap1273',host391.online.map109?'Custom map · both vote':'Random map',pos(5))
 const base1407=default1407(current1278()),n1407=pick1407===100?0:pick1407||base1407
 if(role109===2)box('guest1407',label1407(n1407||Infinity)+' · HOST',pos(1,2),false,gold)
 else for(let j=0;j<3;j++){
 const place=pos(1,2).replace(/left:[^;]+;width:[^;]+;/,`left:${x+(w+6)/2+[0,.22,.8][j]*(w-6)/2}px;width:${[.2,.56,.2][j]*(w-6)/2}px;`)
 if(box('turn1407'+j,j===1?label1407(n1407||Infinity):j?'＋':'−',place,true,gold)){
 pick1407=j===1?(n1407?100:0):Math.max(1,Math.min(99,(n1407||base1407)+j-1));h.play('click',.6);return true}}
 if(role109!==2?box('settings391',modes391[rule391]+' ▾',pos(1,1),true,ice):box('rules1273',modes391[rule391],pos(1,1),false,ice)){picker1273='orders';page1273=0}
 const guestClock=role109===2,off=guestClock?host391.online.untimed:untimed
 const clockLabel=off?'Clock OFF':allowance(rule391)===300?'5 min / activation':'20 min / phase'
 if(box('timerSetting',clockLabel+'\n'+(guestClock?'Host setting':'Tap to toggle'),pos(2,2),true,off?ice:gold)&&!guestClock){untimed=!untimed;h.play('click',.5)}
 box('alert391',['Both lock together','Random draws','Move low · fire high','Weighted draws','Alternate groups','Any group first'][rule391]+'\n'+(off?'No deadline':'Timeout loses'),pos(2,1),false,ice)
 if(role109!==2&&isClash1278()){
 for(let n=1;n<=4;n++)if(box('size1397'+n,(size1278(current1278())===n?'✓ ':'')+n+' v '+n+' · '+185*n+' pts',pos(3+Math.floor((n-1)/2),n%2?1:2),true,ice))format1270=n===4?2:n+3
 }
 else if(format1270===7)box('edge1397','Deploy along opposite long edges · highest VP wins',pos(4))
 if(box('accept391',rule391&&rule391<4?'ACCEPT RULES · CHOOSE FLEET ▸':'CHOOSE FLEET  ▸',pos(6),true)){page1273=0;picker1273="start1282";confirm391=true;query1274='';saves1249=false;list1270="";filter1270=false;side1249=tab109=0}
 if(box('cancel','◂ BACK',pos(7),true)){if(role109!==2)format1270=-1;host391=null}
 return true
 }else if(edit)choice=dockyard(h,pos)
 else{
 const clash=logbook().route!==4&&isClash1278()
 const hot=k=>h.homeKey185?.(k)
 // Only rebuild compatibility after a library, scenario or rules change.
 if(!poolCache1278||poolCache1278.shelf!==shelf109||poolCache1278.format!==format1270||poolCache1278.editor!==(logbook().route===4)||poolCache1278.classes!==h.classes){
 const skipped=[],pool188=[]
 for(const [idx,item] of [...shelf109.duels,...shelf109.fleets.map(B=>({B}))].entries()){
 const b=clone109(item.B),id=item.id||(!clash&&id1291(b))||options.findIndex(o=>o[1]===b.list)+1;b.rank??=0;b.team=0
 const why=reject1273(h,b,id,clash,item.id),title=b.fleetTitle1002||(id?fleetName(id):b.list)+' #'+(idx+1)
 if(why){skipped.push({title,why});continue}
 pool188.push({id,B:id>12&&!clash?{...refit1285(0,id,b.change1285),fleetTitle1002:b.fleetTitle1002,copy1293:b.copy1293}:clash?{...clashFleet1271(id),units:b.units}:b,title,copy:'Saved',fac:faction1249(h,b.list)})}
 poolCache1278={shelf:shelf109,format:format1270,editor:logbook().route===4,classes:h.classes,skipped,pool188}
 }
 const {skipped,pool188}=poolCache1278
 if(picker1273==='skipped'){
 const pages=Math.max(1,Math.ceil(skipped.length/3));page1273%=pages
 box('whyhead','INCOMPATIBLE SAVES · '+(page1273+1)+' / '+pages,pos(0))
 skipped.slice(page1273*3,page1273*3+3).forEach(({title,why},i)=>{box('why1273'+i,title.slice(0,32)+'\n'+why,pos(1+i*2),false,ice)})
 if(pages>1&&box('more1273','Next ▸',pos(7,2),true))page1273=(page1273+1)%pages
 if(box('cancel','◂ BACK',pos(7,1),true))picker1273='';return true}
 const editor=logbook().route===4
 const all=options.slice(0,clash?5:options.length).map((o,i)=>({id:i+1,B:clash?clashFleet1271(i+1):roster(0,i+1),title:clash?clashHull1271(o[1]).join(' / '):fleetName(i+1),fac:faction1249(h,o[1]),copy:o[5]?'Minelayer':'Default'}))
 if(clash){for(let id=13;id<=options.length;id++)if(options[id-1][6].length)all.push({id,B:clashFleet1271(id),copy:'Default'});all.push({id:11,B:clashFleet1271(11),fac:'MARINES',copy:'Default'});for(const r of all){r.title=r.B.units.map(u=>u.ships[0]).join(' / ')}
 for(let id=1;id<=options.length;id++){if(id>5&&!options[id-1][6]?.length)continue;const o=options[id-1],n=size1278(current1278());for(const c of clashHull1271(o[1])){if(h.points[c]>185||all.some(r=>r.id===id&&r.B.units.every(u=>u.ships[0]===c)))continue
 const B=clashFleet1271(id);for(const u of B.units)u.ships=[c];all.push({id,B,title:n+' × '+c,fac:faction1249(h,o[1]),copy:(n*h.points[c])+' pts'})}}
 for(const r of all){const counts=new Map();for(const u of r.B.units){const c=u.ships[0];counts.set(c,(counts.get(c)||0)+1)}r.title=[...counts].map(([c,n])=>(n>1?n+' × ':'')+(h.classes[c]?.title||c).split('-class')[0]).join(' / ');r.copy=h.buildPts(r.B)+' pts'}}
 const branch=id=>faction1249(h,id),label=id=>fleetNames1002[id]?.[1]||h.lists[id]?.name||id
 const source=[...pool188,...all];for(const r of source)r.fac=branch(r.B.list)
 const facs=[...new Set(source.map(r=>r.fac))].sort(),fac=facs[side1249]||facs[0]
 const lists=[...new Set(source.filter(r=>r.fac===fac).map(r=>r.B.list))].sort((a,b)=>label(a).localeCompare(label(b)))
 if(!scope1398&&!picker1273)picker1273='start1282'
 if(picker1273==='faction'||picker1273==='start1282'){
 const n=Math.max(1,Math.ceil(facs.length/10));page1273%=n
 box('title','CHOOSE FACTION   ·   '+(page1273+1)+' / '+n+'\n'+(editor?'Library':scenario391(current1278())+' · '+cap1278(current1278())+' pts'),pos(0))
 for(const [i,name] of facs.slice(page1273*10,page1273*10+10).entries())if(box('fac1270'+i,name,pos(1+(i>>1),1+i%2),true,ice)){side1249=facs.indexOf(name);tab109=page1273=0;scope1398=null;query1274='';picker1273='lists1398';return true}
 if(n>1&&box('next1283','NEXT · '+(page1273+1)+' / '+n,pos(6),true))page1273=(page1273+1)%n
 if(box('cancel','◂ BACK',pos(7),true)){if(editor){page109='editor';selecting=false;logbook().route=0}else confirm391=false;picker1273=''}return true}
 if(picker1273==='lists1398'||!lists.includes(scope1398)){
 const pages=Math.max(1,Math.ceil(lists.length/5));page1273%=pages
 box('title',fac+' · CHOOSE FLEET LIST',pos(0))
 for(const [i,id] of lists.slice(page1273*5,page1273*5+5).entries())if(box('list1398'+i,label(id),pos(i+1),true,ice)){scope1398=id;query1274='';tab109=page1273=0;defaults1398=customs1398=true;picker1273='';return true}
 if(pages>1&&box('next1398','NEXT · '+(page1273+1)+' / '+pages,pos(6),true))page1273=(page1273+1)%pages
 if(box('cancel','◂ FACTIONS',pos(7),true)){picker1273='start1282';page1273=Math.floor(side1249/10)}return true}
 box('title',label(scope1398)+' · '+cap1278(current1278())+' pts\n'+(editor?'FLEET LIBRARY':scenario391(current1278())+' · '+modes391[rule391]),pos(0))
 if(picker1273!=='search'){
 if(box('custom1398',(customs1398?'☑  ':'☐  ')+'Custom',pos(1,1),true,customs1398?gold:ice)){customs1398=!customs1398;tab109=0}
 if(box('default1398',(defaults1398?'☑  ':'☐  ')+'Defaults',pos(1,2),true,defaults1398?gold:ice)){defaults1398=!defaults1398;tab109=0}}
 const pool1274=[...customs1398?pool188:[],...defaults1398?all:[]].filter(r=>r.B.list===scope1398).sort((a,b)=>Number(b.copy==='Saved')-Number(a.copy==='Saved')||a.title.localeCompare(b.title))
 const match1274=(r,q)=>[r.title,r.copy,options[r.id-1][0],...r.B.units.flatMap(u=>u.ships)].join(' ').toUpperCase().includes(q)
 const rows=pool1274.filter(r=>match1274(r,query1274))
 if(picker1273==='search'){
 const hits=pool1274.filter(r=>match1274(r,draft1274)).length
 box('searchText1274',(draft1274||'Fleet or hull')+'   ·   '+hits+' matches',pos(2))
 for(const [j,line] of ['1234567890','QWERTYUIOP','ASDFGHJKL','ZXCVBNM'].entries()){
 const pitch=w/10
 for(const [k,ch] of [...line].entries())if(box('letter1274'+ch,ch,`left:${x+(k+(10-line.length)/2)*pitch}px;width:${pitch-2}px;top:${y+(3+j)*gap}px;--duel-row:1;`,true,ice)&&draft1274.length<18)draft1274+=ch
 }
 for(const [i,name] of ['Cancel','Clear','⌫','Show '+hits].entries())if(box('searchKey1274'+i,name,`left:${x+i*w/4}px;width:${w/4-3}px;top:${y+7*gap}px;--duel-row:1;`,true)){if(i===0)picker1273='';if(i===1)draft1274='';if(i===2)draft1274=draft1274.slice(0,-1);if(i===3){query1274=draft1274;tab109=0;picker1273=''}}
 return true}
 const pages=Math.max(1,Math.ceil(rows.length/4));tab109%=pages
 if(!rows.length)box('empty1270',query1274?'No matches · change search or filters':'No matching fleets · check filters',pos(4))
 for(const [i,r] of rows.slice(tab109*4,tab109*4+4).entries())if(box('fleet1270'+i,r.title+'\n'+(r.copy==='Saved'?'Custom':'Default')+' · '+(r.id<=12&&!clash?inspect(h,r.B).total:h.buildPts(r.B))+' pts',pos(i+2),true,ice,'overflow:hidden;white-space:normal;overflow-wrap:anywhere;')||hot('o'+(i+1))){edit={id:r.id,B:clone109(r.B),clash1271:clash,fromSave1293:r.copy==='Saved'};wing=false;return true}
 if(box('search1274',query1274?'Find · '+query1274:'Search fleet or hull',pos(6,pages>1?1:0),true,ice)){draft1274=query1274;picker1273='search'}
 if(pages>1){if(box('next1249','Next ▸ '+(tab109+1)+' / '+pages,pos(6,2),true)||hot('more'))tab109=(tab109+1)%pages;if(hot('prior'))tab109=(tab109+pages-1)%pages}
 if(skipped.length&&box('skipped1273','Excluded · '+skipped.length,pos(7,2),true,ice)){picker1273='skipped';page1273=0}
 if(box('cancel','◂ BACK',pos(7,skipped.length?1:0),true)){picker1273='lists1398';page1273=Math.floor(lists.indexOf(scope1398)/5)}
 }
 if(!choice)return true
 selecting=false
 seat=spawn({player:me,online:{...choice,repeatContest:true,roundOrder:true,rankTie:true,pickGroup:true,untimed:role109===2?!!host391.online.untimed:untimed,pending1415:logbook().route===2&&role109===1&&!invited1380,direct1414:logbook().route===2?(role109===1?invited1380:host391?.online?.reserved1380===me?host391.player:null):null,limit1407:pick1407||default1407(current1278()),reserved1380:role109===1&&logbook().route===2?invited1380:null,lead1331:true,roll1330:true,variant1278:variant1278(),clash1271:isClash1278(),short1270:format1270===1,rules391:rule391,target391:host391,role109,map109:role109===1&&compatible1273(choice1253,format1270)?proposal109:0,chart1253:encode1253(role109===1&&proposal109&&compatible1273(choice1253,format1270)?choice1253:[]),startElo:rating(),infected:carrier(),privateMatch:logbook().route===2,since:time.now,salt:1+Math.floor(Math.random()*1000000000)}});remember1305(seat.online,seat.online.clash1271?null:chosen1304);h.clear();if(ui.open)ui.open.style=hide
 }

 if(battle){table(h,battle,dt);return true}
 if(!seat.online.foe&&h.clear)h.clear()
 if(seat.online.foe){
  const q=[...having('online')].find(o=>o!==seat&&o.player&&o.player!==seat.player&&o.online.salt===seat.online.foe&&o.online.foe===seat.online.salt&&!o.online.quit&&o.online.rules391===seat.online.rules391&&same1407(o.online,seat.online)&&(o.online.variant1278||0)===(seat.online.variant1278||0)&&!!o.online.clash1271===!!seat.online.clash1271&&!!o.online.short1270===!!seat.online.short1270&&o.online.privateMatch===seat.online.privateMatch&&(!seat.online.privateMatch||allowed1414(seat,o)));
  if(q){seat.online.peer=q;battle=logbook()?.side?make(q,seat,h):make(seat,q,h);return true}
  const saved=logbook(),peerLog=saved&&[...having('signal')].find(p=>p.player&&p.player!==me&&p.signal.salt===saved.foe&&p.signal.foe===saved.salt&&same1407(p.signal,saved)&&clockFormat(p.signal)===(clockFormat(saved)^524288)&&(p.signal.variant1278||0)===(saved.variant1278||0))
  const expired=peerLog&&restoredExpiry(saved,peerLog.signal,Math.floor(Date.now()/1000))
  // A rival can finish while this captain is already on the waiting screen.
  const receipt=priorClockResult(saved)||(expired?{salt:peerLog.signal.salt,startElo:peerLog.signal.startElo,verdictClock:expired}:null)
  if(receipt&&acceptClock(saved,receipt,recordOf(me),h.lists?.[options[saved.list-1]?.[1]])){
   exit(h,true);return true
  }
  const preview=peerLog&&restoreDisplay(saved,peerLog.signal,saved.side,Math.floor(Date.now()/1000))
  box('wait',(seat.online.privateMatch?'Restoring orders · waiting for your captain':'Restoring orders · waiting for rival')+(preview?'\n'+preview:''), 'top:38%;left:8%;width:80%');if(box('back','◂ BACK','left:8%;width:40%;bottom:12%',true))exit(h,true);else{
   const prior=seat.online.privateMatch&&[...having('signal')].find(p=>p.player&&p.player!==me&&p.signal.privateMatch&&p.signal.salt===seat.online.foe&&p.signal.foe===seat.online.salt)
   const needs=!seat.online.direct1414&&prior&&(!me.party?.id||prior.player.party?.id!==me.party.id)
   if(prior&&!needs)box('restoreReady1380','Rival taps RESUME','left:51%;width:40%;bottom:12%',false,ice)
   else if(box('inviteRestore1324',needs?'PARTY INVITE':'INVITE TO ROOM','left:51%;width:40%;bottom:12%',true))open(needs?'spawn:party/add/'+prior.player:'spawn:invite')
  }return true
 }
 if(seat.online.pending1415){
  const roster=[...having('signal')].filter(q=>q.player&&q.player!==me)
  const hgt=Math.min(55,(canvas.safeArea[3]-8)/8),row=(j,c=0)=>`top:${canvas.safeArea[1]+(canvas.safeArea[3]-8*hgt)/2+j*hgt}px;left:${c===1?7:c===2?48:7}%;width:${c?39:80}%;--duel-row:1;`
  const pages=Math.max(1,Math.ceil(roster.length/3));partyPage1274%=pages
  box('setup1415','PRIVATE · '+scenario391(seat.online)+' · '+modes391[seat.online.rules391],row(0))
  box('send1415','Invite a friend, then reserve their seat by name.',row(1),false,ice)
  if(box('invite','INVITE TO ROOM',row(2),true,gold))open('spawn:invite')
  if(!roster.length)box('empty1415','Waiting for your friend in this room',row(4),false,ice)
  for(const [i,q] of roster.slice(partyPage1274*3,partyPage1274*3+3).entries()){
   if(box('party1255'+i,'RESERVE FOR '+(q.player.name||'Captain')+(q.signal.inviter1415===me?' · INVITED':''),row(3+i),true,ice)){
    seat.online.direct1414=q.player;seat.online.reserved1380=q.player;seat.online.pending1415=false;h.play('clank',.6);return true
   }
  }
  if(pages>1&&box('partyMore1274','Next · '+(partyPage1274+1)+' / '+pages,row(6),true))partyPage1274=(partyPage1274+1)%pages
  if(box('back','CLOSE LOBBY',row(7),true))exit(h)
  return true
 }
 const active=[...having('online')].filter(t=>t.player&&!t.online.pending1415&&t.online.privateMatch===seat.online.privateMatch&&(!seat.online.privateMatch||t===seat||allowed1414(seat,t))&&!t.online.quit&&(!t.online.foe||t.online.peer===seat)&&options[t.online.list-1]&&unpack(h,t.online,0)).sort((a,b)=>a.online.since-b.online.since||a.online.salt-b.online.salt||String(a.player.name).localeCompare(String(b.player.name)))
 const host=seat.online.role109===1?seat:seat.online.target391
 const pair=seat.online.role109?[host,active.find(t=>t.online.role109===2&&t.online.target391===host&&(!host?.online?.reserved1380||host.online.reserved1380===t.player)&&(t.online.variant1278||0)===(host?.online?.variant1278||0)&&t.online.clash1271===host?.online?.clash1271&&t.online.short1270===host?.online?.short1270&&t.online.rules391===host?.online?.rules391&&same1407(t.online,host?.online))].filter(t=>t&&active.includes(t)):active.filter(t=>!t.online.role109&&(t.online.variant1278||0)===(seat.online.variant1278||0)&&t.online.clash1271===seat.online.clash1271&&t.online.short1270===seat.online.short1270&&t.online.rules391===seat.online.rules391&&same1407(t.online,seat.online)).slice(0,2),at=pair.indexOf(seat)
 if(seat.online.peer&&(pair.length!==2||at<0||pair[1-at]!==seat.online.peer)){seat.online.peer=null;seat.online.vote109=0}
 if(seat.online.role109===2&&(!host?.online||seat.online.privateMatch&&(!allowed1414(seat,host)||host.online.reserved1380&&host.online.reserved1380!==me)||host.online.quit||host.online.peer&&host.online.peer!==seat||host.online.foe&&host.online.foe!==seat.online.salt)){exit(h);selecting=true;return true}
 if(at>=0&&pair.length===2&&time.now-pair[1].online.since>.6){const foe=pair[1-at];if(foe.online.foe&&foe.online.foe!==seat.online.salt){}else if(seat.online.peer!==foe)seat.online.peer=foe;else if(foe.online.peer===seat){const offer=pair[0].online.map109||pair[1].online.map109;if(offer){const pos=i=>`top:${10+i*10}%;left:8%;width:80%;`;box('votehead','CUSTOM MAP   /   BOTH MUST AGREE',pos(0));if(offer===16777216){preview1253(pair[0].online.map109?pair[0].online:pair[1].online);box('rule1253','Duel · all terrain blocks fire and hazards movement',pos(1),false,ice,'font-size:11px;padding:3px;')} if(box('voteout','◂ LEAVE',pos(8),true)){exit(h);return true}if(!seat.online.vote109){if(box('accept','ACCEPT MAP',pos(6),true))seat.online.vote109=1;if(box('reject','ROLL RANDOM',pos(7),true))seat.online.vote109=2;return true}if(!foe.online.vote109){box('await','Waiting for rival',pos(6));return true}}seat.online.foe=foe.online.salt;battle=make(pair[0],pair[1],h);record(battle);table(h,battle,dt);return true}}
 const center='left:50%;transform:translateX(-50%);'
 const hosting=seat.online.role109===1,scope=seat.online.privateMatch?'PRIVATE':'PUBLIC'
 const top=Math.max(14,Math.round((canvas.height-300)/2)),width='width:min(80%,390px);'
 box('wait',hosting?scope+' LOBBY   ·   1 / 2':scope+'   /   FLEET DUEL',center+width+'top:'+top+'px;',false,gold)
 box('table1247',scenario391(seat.online)+' · '+(cap1278(seat.online))+' pts\n'+modes391[seat.online.rules391]+'   /   '+(seat.online.clash1271?options[seat.online.list-1][0]:localTitle1304(fleetName(seat.online.list))),center+width+'top:'+(top+50)+'px;',false,ice)
 box('rival1247',pair.length===2?'Connecting captains…':hosting?(seat.online.reserved1380?'Reserved for '+(seat.online.reserved1380.name||'your rival'):'Waiting for another player')+(seat.online.reserved1380?'\nChoose JOIN DUEL on the title screen':'\nMultiplayer → Join public in this room'):seat.online.role109===2?'Waiting for host…':'Waiting for another captain',center+width+'top:'+(top+122)+'px;')
 if(box('back',hosting?'CLOSE LOBBY':'LEAVE QUEUE','left:9%;width:39%;top:'+(top+210)+'px;',true))exit(h)
 else if(hosting&&!seat.online.direct1414&&seat.online.reserved1380&&!sameParty1391(me,seat.online.reserved1380)&&[...having('signal')].some(q=>q.player===seat.online.reserved1380)){
  if(box('restoreParty1391','PARTY INVITE','left:50%;width:39%;top:'+(top+210)+'px;',true,ice))open('spawn:party/add/'+seat.online.reserved1380)
 }else if(box('invite','INVITE','left:50%;width:39%;top:'+(top+210)+'px;',true,ice))open('spawn:invite')
 return true
}

function traceSplit(t,plan,damage,blocked){
 plan.blocked+=blocked;plan.hits+=damage
 if(!t.brace54||!damage)return
 const sources=t.splitSources??=[]
 for(let i=0;i<damage;i++)sources[t.pending+i]=plan
}
function braceHits(s,n,roll){
 const left=s.hp-(s.heldHull||0)
 if(left>0)s.finish=-1
 let saves=0
 for(let i=0;i<n;i++){
  if(roll()>=4){saves++;if(s.splitSources?.[i])s.splitSources[i].saved++;continue}
  if(i+1-saves===left)s.finish=s.hitKinds?.[i]??-1
 }
 s.hitKinds=null;s.splitSources=null
 return saves
}
function hullLeftAfterOrders(t){return t.hp-(t.heldHull||0)-t.pending}
function tagLoss(t,k,n){
 if(n>0){const kinds=t.hitKinds??=[];for(let i=0;i<n;i++)kinds[t.pending+i]=k}
 const left=hullLeftAfterOrders(t)
 if(left>0&&n>=left)t.finish=k
}
