import {tradersIssue} from './resvar.js'
import {threeOf} from './counterStrike.js'
/* Printed force limits, one row per sheet. Data only: the checker below reads it.
   fac: factions allowed · kinds: hull kinds allowed · most: ceiling per kind
   share: least part of the points spent on a kind · cmd: false = no commander
   groups: least number of ships and squadrons · capitals: most ships that are not escorts
   lead: the printed commander, as an XR rank and mark
   captain: a free printed captain, seated in the first unit after muster */
const cruisers=['lc','cr','hc'] /* the refights field Styx and Hades heavy cruisers under "cruisers only" */
const janobeg={title:'Janobeg the Vile',ld:8,mark:'slaanesh'}
const leigh={title:'Captain Leigh',ld:9,rerolls:1}
const drusil={title:'Drusil Spittletongue',ld:9,mark:'slaanesh'}
const chaosMarks=['khorne','nurgle','slaanesh','undiv','tzeentch']
/* Raiders and Hunter, Prey print one roster: half escorts each side, and two raider groups. */
const swords=Array(6).fill('sword'),infidels=Array(4).fill('infidel')
const hunt={
 atk:{most:{bb:1},share:{esc:.5},start:[['lunar'],['dictator'],swords,swords,Array(6).fill('cobra')]},
 def:{most:{bb:0},share:{esc:.5},groups:2,start:[['slaughter'],infidels,infidels]}
}
const lineShips=['cr','hc','bc','bb']
/* Three rulebook runs (XR pp.94-96, 111). They take their points from the scenario or the convoy's size, not from a row here. */
const navyRun={listName:'an Imperial Navy list',ban:['smbarge','smstrike','nova','gladius','hunter'],banned:'no Space Marine ships'}
export const ownRuns=['gauntlet','pelu','hidden']
export const fleetLimits={
 gauntlet:{atk:{fac:['orks'],kinds:['esc']},def:{...navyRun,lists:['gothic','armageddon','bastion','bakka'],kinds:['esc','lc','cr'],most:{cr:1}}},
 /* `room` keeps the starting fleet short of the limit, here for four minefields. */
 pelu:{atk:{fac:['orks'],rolled:'arrivals',list:'greentide'},def:{...navyRun,lists:['gothic','armageddon','bastion'],kinds:['cr','bc','bb'],room:160}},
 hidden:{atk:{rolled:'contacts'},def:{}},
 /* Magazine 13 p.29: 1,600 a side; the attacker must take the Venturer and Lysander at 255 together. */
 fan80101:{a:0,d:1500,atk:{rolled:true},def:{guests:['blackShip9','deathwatch14'],ban:['blackstone','pk102'],banned:'no Planet Killer or Activated Blackstone Fortress'}},
 fan90129:{a:1000,d:1000},
 /* The Hulk's 610 points come out of the Orks' 1,000. */
 fan70102:{a:1000,d:390,atk:{},def:{fac:['orks'],ban:['levi96'],banned:'the Hulk is already in the force',start:[['rok87'],['rok87'],['rok87'],['rok87']]}},
 /* No points are printed: two cruisers and two squadrons of three Swords. The pirates roll their escorts. */
 fan30101:{a:700,d:0,atk:{fac:['imperial'],cruisers:2,escorts:6,most:{bc:1},min:{sword:6},cmd:false,start:[['lunar'],['lunar'],['sword','sword','sword'],['sword','sword','sword']]},def:{rolled:'escorts',list:'greentide'}},
 /* The Eldar Haven, Warp Rift 16: the Haven Spire is free and comes on top. */
 fan70136:{a:1500,d:1000,def:{fac:['eldar']}},
 fan50103:{a:1500,d:1000,def:{fac:['eldar']}},
 /* One Devastation or Styx for every 500 points becomes a minelayer, free. */
 fan30116:{a:1000,d:1000,atk:{fac:['chaos'],layers:2,start:[['devastation'],['devastation']]}},
 /* The two Activated Blackstones are free and come on top. */
 fan80206:{a:1500,d:1500,atk:{fac:['chaos'],ban:['blackstone','pk102'],banned:'the two Blackstones are free; no Planet Killer'},def:{notFac:'chaos'}},
 fan80126:{a:1600,d:1600,atk:{adds:['hawking'],min:{hawking:1},one:'hawking',cmd:true},def:{cmd:true}},
 /* Magazine 14 p.29: 3,000 a side, no transports; the Venturer and Lysander cost 255 together. */
 fan60101:{a:3000,d:3000,atk:{fac:['chaos'],ban:['blackstone','pk102','transport'],banned:'no Planet Killer, Blackstone Fortress or transports',cmd:true,
   lead:{title:'Ahriman',ld:10,named:true,card:{title:'Ahriman',ld:10,pts:200,rerolls:1,sorcery:true}}},
  def:{notFac:'chaos',adds:['hawking'],min:{hawking:1},one:'hawking',ban:['transport'],banned:'no transports',cmd:true}},
 /* 2,000 is the whole defending fleet, Demiurg included; the survivors of Hydrass come on top. */
 fan80211:{a:1000,d:2000,atk:{fac:['imperial','marines'],cmd:false},
  def:{fac:['tau'],ban:['hero4','cit499','rig495','caravan497'],banned:'no Hero class cruisers, Citadels, Rigs or Caravans',traders:true,start:[['strong499'],['explorer4'],['explorer4'],['orca4','orca4','orca4'],['orca4','orca4','orca4'],['messenger4']]}},
 /* 500 more points of transports are free of this limit; each Imperial ship costs 185 at most. */
 fan70121:{a:1250,d:750,atk:{fac:['marines']},def:{fac:['imperial'],dearest:185,pair:true,cmd:true,start:[['lunar'],['lunar']]}},
 fan90406:{a:1500,d:1500,atk:{fac:['tau'],only:['explorer4','hero4','orca4'],capitals:7,min:{explorer4:1},start:[['explorer4'],['hero4']]},
  def:{fac:['imperial'],lists:['armageddon'],min:{smstrike:2,sword:2},start:[['smstrike'],['smstrike'],['lunar'],['sword','sword','sword']]}},
 fan40021:{a:1500,d:900,atk:{fac:['imperial'],cruisers:4,escorts:10,most:{bc:1},carrier:true,start:[['lunar'],['lunar'],['gothic'],['dictator'],['sword','sword','sword'],['sword','sword','sword'],['cobra','cobra','cobra','cobra']]},
  def:{fac:['chaos','imperial'],cruisers:2,escorts:6,most:{bc:1},decks:1,threes:true,start:[['murder'],['carnage'],['iconoclast','iconoclast','iconoclast'],['iconoclast','iconoclast','iconoclast']]}},
 fan40121:{a:2000,d:1500,atk:{ban:['levi96'],banned:'no second Ork Space Hulk'},def:{fac:['imperial'],lists:['armageddon'],min:{smstrike:2},start:[['smstrike'],['smstrike'],['lunar'],['lunar'],['sword','sword','sword']]}},
 /* `world` belongs to the borrowed Planetary Assault: size, battlezone and the free station. */
 fan60005:{a:1500,d:1500,world:{size:'medium',zone:3,evacuation:true,turnStart:['wakeMerchant']},
  atk:{fac:['imperial'],lists:['armageddon'],adds:['retribution'],min:{retribution:1,smstrike:2},start:[['retribution'],['smstrike'],['smstrike'],['lunar'],['lunar'],['lunar']],
   cmd:true,lead:{title:'Admiral Jallaque',ld:10,named:true,aboard:'retribution',card:{title:'Admiral Jallaque',ld:10,pts:200,rerolls:2}}},
  def:{fac:['tau']}},
 fan10231:{a:2000,d:2000,atk:{fac:['chaos'],most:{bb:1},ban:['blackstone','pk102'],banned:'no Planet Killer or Blackstone Fortress',marks:['tzeentch'],vanguard:300,atLeast:2,cmd:true,
   lead:{title:'Ahriman',ld:10,named:true,card:{title:'Ahriman',ld:10,pts:200,rerolls:1,sorcery:true}}},
  def:{fac:['imperial'],most:{bb:0,bc:1},decks:1,bays:4,novas:1}},
 fan60011:{a:1500,d:1500,world:{size:'medium',zone:4,station:'watchStation'},atk:{fac:['imperial'],lists:['armageddon'],min:{smstrike:2},start:[['smstrike'],['smstrike'],['lunar']],cmd:true},def:{fac:['tau'],ban:['dhow488','rig495']}},
 /* The station's 130 points come out of the Navy's 1,000. */
 fan20101:{a:1000,d:870,atk:{fac:['chaos'],most:{bb:0,bc:0,gc:0,hc:0},cmd:true},def:{fac:['imperial'],most:{bb:0,bc:0,gc:0,hc:0},cmd:true}},
 fan20106:{a:500,d:500,atk:{},def:{fac:['imperial','chaos','eldar','darkeldar','orks','tau','marines','inquisition','mechanicus','rogue']}},
 fan40201:{a:750,d:750,atk:{share:{esc:.5}},def:{}},
 fan50026:{a:1000,d:500,...hunt},
 fan70106:{a:1000,d:500,...hunt},
 /* Captain Durhan's Lunar and the Gift itself come on top. */
 fan70116:{a:1000,d:1250,atk:{fac:['imperial'],share:{esc:.5},start:[['lunar'],['dictator'],swords,swords,Array(6).fill('cobra')]},
  def:{fac:['orks'],share:{esc:.5},groups:4,start:[['terrorship'],['killkroozer'],['killkroozer'],Array(4).fill('onslaught'),Array(4).fill('onslaught'),Array(4).fill('ravager'),Array(4).fill('grunt'),Array(5).fill('brute')]}},
 /* No points are printed: four cruisers against two and one squadron of five. */
 fan90066:{a:1000,d:1000,atk:{fac:['chaos'],exact:{cr:4},decks:1,start:[['carnage'],['murder'],['slaughter'],['devastation']]},
  def:{fac:['imperial'],exact:{cr:2,esc:5},decks:1,squads:1,start:[['lunar'],['dictator'],Array(5).fill('sword')]}},
 fan90403:{a:1500,d:1500,atk:{},def:{}},
 fan80511:{a:500,d:500,atk:{},def:{}},
 fan80521:{a:500,d:1000,atk:{},def:{}},
 fan80026:{a:1300,d:1300,atk:{fac:['chaos'],exact:{cr:2,bb:1,esc:5},decks:1,start:[['despoiler'],['murder'],['murder'],['iconoclast','iconoclast','iconoclast','iconoclast','iconoclast']]},
  def:{fac:['imperial'],exact:{lc:3,cr:2,esc:6},decks:1,start:[['dauntless'],['dauntless'],['dauntless'],['lunar'],['dictator'],['sword','sword','sword'],['cobra','cobra','cobra']]}},
 fan40206:{a:1000,d:1000,atk:{},def:{fac:['imperial','marines','mechanicus','rogue']}},
 fan80526:{a:1000,d:1000,atk:{},def:{}},
 fan60501:{a:1000,d:1500,atk:{fac:['chaos']},def:{fac:['imperial']}},
 /* Janobeg's XR price, Ld 8 lord 50 and his mark 15, comes out of the Chaos 2,000. */
 fan10526:{a:2000,d:1935,atk:{fac:['imperial'],lead:{title:'Admiral Ramirez',ld:9}},def:{fac:['chaos'],lead:drusil,second:{...janobeg,rerolls:1}}},
 /* The hunters equal the lone ship's points; 240 leaves room for a cruiser and two escorts. */
 fan30002:{a:400,d:400,matchFloor:240,atk:{fac:['imperial','chaos'],kinds:['cr','esc'],capitals:1,need:['cr','esc'],cmd:false},def:{fac:['imperial','chaos'],kinds:lineShips,ships:1}},
 fan30003:{a:1200,d:700,atk:{fac:['tau'],flag:['explorer4','custodian']},def:{fac:['eldar']}},
 fan50116:{a:600,d:300,atk:{share:{esc:.5}},def:{}},
 fan10266:{a:1000,d:1000,atk:{},def:{}},
 fan70126:{a:1000,d:1500,atk:{fac:['marines']},def:{fac:['imperial'],kinds:['esc','cr','bc','bb']}},
 fan70103:{a:250,d:250,atk:{fac:['imperial'],kinds:['esc'],cmd:false,captain:leigh},def:{fac:['orks'],captain:{title:'Warlord Gutztoof',ld:8,rerolls:2}}},
 fan60031:{a:1000,d:750,atk:{},def:{fac:['imperial']}},
 fan50106:{a:1200,d:1500,atk:{fac:['orks'],decks:2},def:{fac:['imperial'],decks:2}},
 fan50101:{a:1500,d:1200,atk:{fac:['orks'],decks:3},def:{fac:['imperial'],decks:2}},
 fan70206:{a:2000,d:2000,atk:{},def:{}},
 fan10201:{a:700,d:700,atk:{fac:['eldar']},def:{fac:['chaos'],kinds:cruisers}},
 fan10206:{a:1000,d:1000,atk:{fac:['imperial'],lead:{title:'Admiral Ramirez',ld:9}},def:{fac:['chaos'],lead:janobeg}},
 fan30501:{a:400,d:800,atk:{fac:['imperial'],kinds:cruisers,cmd:false},def:{fac:['chaos'],kinds:cruisers,lead:janobeg}},
 fan20206:{a:500,d:750,atk:{fac:['imperial'],kinds:cruisers,cmd:false},def:{fac:['chaos'],kinds:cruisers,lead:{title:'Gunther Rhea',ld:8,mark:'slaanesh'}}},
 fan30506:{a:300,d:300,atk:{fac:['orks'],kinds:['esc'],cmd:false},def:{fac:['imperial'],kinds:['esc'],cmd:false,captain:leigh}},
 fan30202:{a:750,d:1000,atk:{most:{bb:0}},def:{most:{bb:0},share:{esc:.25}}},
 fan80031:{a:2000,d:3000,atk:{lists:['bakka'],listName:'Battlefleet Bakka',min:{astra354:1},start:[['astra354']],lead:{title:'Lord Admiral Rath',ld:10,named:true}},def:{fac:['tyranids']}},
 fan70501:{a:660,d:2000,atk:{most:{bb:0}},def:{}},
 fan80506:{a:500,d:500,atk:{kinds:['esc']},def:{most:{bb:0},capitals:2}},
 fan90401:{a:400,d:400,atk:{fac:['imperial'],kinds:['esc'],cmd:false,captain:leigh},def:{fac:['orks'],kinds:['esc'],cmd:false}}
}
/* These sheets print forces only and name a rulebook battle for the rest. */
export const parents={fan10231:'escalation',fan30501:'blockade',fan20206:'bait',fan10202:'escalation',fan60011:'assault',fan60005:'assault'}
const home={imperial:'gothic',chaos:'incursion',eldar:'corsair',orks:'greentide',tau:'merchantfleet',marines:'crusade',tyranids:'hivefleet'}
const plural={lc:'light cruisers',cr:'cruisers',hc:'heavy cruisers',bc:'battlecruisers',gc:'grand cruisers',bb:'battleships',esc:'escorts'}
export {leigh}
export const sideLimits=(key,attack)=>fleetLimits[key]?.[attack?'atk':'def']
export function limitHome(rule,team,list,facOf){
 if(rule.lists)return rule.lists.includes(list)?list:rule.lists[0]
 const mine=list??(team?'incursion':'gothic')
 if(rule.notFac)return facOf(mine)===rule.notFac?'gothic':mine
 return list&&(!rule.fac||rule.fac.includes(facOf(list)))?list:home[rule.fac?.[0]]??mine
}
/* A berth for the commander in one of two sister cruisers. */
export function pairSeat(units,kindOf){
 const all=units.flatMap((q,u)=>q.ships.map((c,s)=>({c,u,s}))),lead=all.find(q=>kindOf(q.c)==='cr'&&all.some(o=>o!==q&&o.c===q.c))
 return lead?{u:lead.u,s:lead.s}:null
}
export function limitIssue(rule,b,{kindOf,facOf,price,total,rank,decks,bays,novas}){
 if(!rule)return ''
 if(rule.notFac&&facOf(b.list||(b.team?'incursion':'gothic'))===rule.notFac)return 'Printed fleet · any fleet but Chaos'
 if(rule.fac&&!rule.fac.includes(facOf(b.list||(b.team?'incursion':'gothic'))))return 'Printed fleet · '+rule.fac.join(' or ')
 const ships=b.units.flatMap(u=>u.ships.map(c=>({u,c,kind:kindOf(c)})))
 const wrong=rule.kinds&&ships.find(s=>!rule.kinds.includes(s.kind))
 if(wrong)return 'Printed limit · '+rule.kinds.map(k=>plural[k]).join(', ')+' only'
 if(rule.traders){const why=tradersIssue(ships.map(s=>s.c));if(why)return why}
 if(rule.exact){
  const odd=ships.find(s=>!rule.exact[s.kind]),off=Object.entries(rule.exact).find(([k,n])=>ships.filter(s=>s.kind===k).length!==n)
  if(odd||off)return 'Printed force · '+Object.entries(rule.exact).map(([k,n])=>n+' '+(n===1?plural[k].replace(/s$/,''):plural[k])).join(', ')
 }
 if(rule.cruisers){
  const cap=ships.filter(s=>s.kind!=='esc')
  if(cap.length!==rule.cruisers||cap.some(s=>!['cr','bc'].includes(s.kind))||ships.length-cap.length!==rule.escorts)return 'Printed force · '+rule.cruisers+' cruisers, one may be a battlecruiser, and '+rule.escorts+' escorts'
 }
 if(rule.carrier&&decks&&!ships.some(s=>decks(s.c)))return 'Printed force · one cruiser must have launch bays'
 if(rule.threes&&!threeOf(b.units.filter(u=>kindOf(u.ships[0])==='esc').map(u=>u.ships.length)))return 'Printed force · squadrons that split into three escorts and three'
 for(const [kind,n] of Object.entries(rule.most||{}))
  if(ships.filter(s=>s.kind===kind).length>n)return 'Printed limit · '+(n?'at most '+n+' ':'no ')+plural[kind]
 if(rule.only&&ships.some(s=>!rule.only.includes(s.c)))return 'Printed fleet · Explorers, Merchants and Orcas only'
 if(rule.lists&&!rule.lists.includes(b.list))return 'Printed fleet · '+(rule.listName??'Armageddon Sector list (Navy with Strike Cruisers)')
 for(const [c,n] of Object.entries(rule.min||{}))
  if(ships.filter(s=>s.c===c).length<n)return 'Printed force · at least '+n+' '+({explorer4:'Explorer',smstrike:'Strike Cruisers',sword:'Swords in a squadron',astra354:'Dominus Astra',retribution:'Retribution',hawking:'Venturer'}[c]??c)
 if(rule.layers&&ships.filter(s=>['styx','devastation'].includes(s.c)).length<rule.layers)return 'Printed force · '+rule.layers+' Devastation or Styx cruisers as minelayers'
 if(rule.one&&ships.filter(s=>s.c===rule.one).length>1)return 'Printed force · there is only one Venturer'
 if(rule.capitals!=null&&ships.filter(s=>s.kind!=='esc').length>rule.capitals)return 'Printed limit · at most '+rule.capitals+' capital ships'
 if(rule.decks!=null&&decks&&ships.filter(s=>decks(s.c)).length>rule.decks)return 'Printed limit · at most '+rule.decks+' ships with launch bays'
 if(rule.bays!=null&&bays&&ships.some(s=>bays(s.c)>rule.bays))return 'Printed limit · a carrier with '+rule.bays+' launch bays at most'
 if(rule.novas!=null&&novas&&ships.filter(s=>novas(s.u,s.c)).length>rule.novas)return 'Printed limit · one ship with a Nova Cannon'
 if(rule.marks&&b.units.some(u=>u.up?.some(k=>chaosMarks.includes(k)&&!rule.marks.includes(k))))return 'Printed limit · Marks of Tzeentch only'
 if(rule.vanguard&&!b.units.some(u=>u.ships.reduce((n,c)=>n+price(b,u,c),0)<=rule.vanguard))return 'Printed force · one ship or squadron of '+rule.vanguard+' points or less to open'
 if(rule.ships!=null&&ships.length>rule.ships)return 'Printed limit · a single warship'
 if(rule.need?.some(k=>!ships.some(s=>s.kind===k)))return 'Printed force · one cruiser with escorts'
 if(rule.flag&&!ships.some(s=>rule.flag.includes(s.c)))return 'Printed force · include Fynd’yon, an Explorer or Custodian'
 for(const [kind,part] of Object.entries(rule.share||{}))
  if(ships.reduce((n,s)=>n+(s.kind===kind?price(b,s.u,s.c):0),0)<part*total(b))return 'Printed limit · at least '+part*100+'% on '+plural[kind]
 if(rule.squads&&b.units.filter(u=>kindOf(u.ships[0])==='esc').length>rule.squads)return 'Printed force · the escorts form a single squadron'
 if(rule.groups&&b.units.length<rule.groups)return 'Printed force · at least '+rule.groups+' ships or squadrons, to split in two'
 if(rule.ban&&ships.some(s=>rule.ban.includes(s.c)))return 'Printed fleet · '+(rule.banned??'no Nicassar vessels')
 if(rule.cmd&&!b.cmd)return 'Printed force · include the fleet commander'
 if(rule.cmd===false&&b.cmd)return 'Printed limit · no fleet commander'
 if(rule.dearest&&ships.some(s=>price(b,s.u,s.c)>rule.dearest))return 'Printed limit · no ship over '+rule.dearest+' points'
 if(rule.pair){
  const flag=b.adm&&b.units[b.adm.u]?.ships[b.adm.s]
  if(!flag||kindOf(flag)!=='cr'||ships.filter(s=>s.c===flag).length<2)return 'Printed force · two cruisers of one class, the commander in one of them'
 }
 if(rule.lead){
  const seat=b.cmd&&b.units[b.adm?.u],lead=b.cmd&&rank(b)
  if(rule.lead.aboard&&seat?.ships[b.adm.s]!==rule.lead.aboard)return 'Printed force · '+rule.lead.title+' aboard the Retribution'
  if(!lead||rule.lead.card&&lead!==rule.lead.card||lead.ld!==rule.lead.ld||rule.lead.mark&&!seat?.up?.includes(rule.lead.mark))
   return rule.lead.title+' · Ld '+rule.lead.ld+' commander'+(rule.lead.mark?' with the Mark of Slaanesh':'')
 }
 return ''
}
