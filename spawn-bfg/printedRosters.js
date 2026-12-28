/* Fleets printed ship by ship for one battle. Row: name, Leadership, printed points, hulls, refits, commander.
   BFG Magazine 18 p.3 (PDF p.5). The page puts the Agrippa "in division with" herself; the Macedon is the only
   other light cruiser in the flotilla, so she is read as the partner. */
const attalidLord={title:'Chaos Lord of Tzeentch',ld:8,rerolls:1,pts:0}
/* BFG Magazine 12 p.14-16 (PDF p.16-18). Only the leaders' Leadership is printed; the rest is rolled. No points
   are printed, so the hulls keep their XR cost. Groups arrive as the map on p.17 shows. */
const lead=(title,ld,rerolls,first)=>({title,ld,rerolls,pts:0,first})
const knights={boardingBonus:1,scornsSlaanesh:true}
export const printedRosters={
 /* Warp Rift 34, PDF p.45. Leadership is printed for the two leaders only. The Sunstar is the eight-hit Galleon with
    the Rogue Trader +1 shield; the Cargo Transports are the rulebook's. */
 hammer:{
  atk:{list:'banisher',rows:[
   ['Damnation’s Fear',10,null,['inqcruiser'],[],{...lead('Inquisitor Lord Crowe',10,1,true),ord:'Hereticus'},{huntsLart:true,staysOn:true,guard415:'Hereticus',sisters:true}]]},
  def:{list:'wolf509',rows:[
   ['Sunstar',9,null,['rtgalleon'],[],null,{lartFleet:true,staysOn:true,shields:3}],
   ['Armed Freighter 1',null,null,['armed500'],[],null,{lartFleet:true,staysOn:true}],
   ['Armed Freighter 2',null,null,['armed500'],[],null,{lartFleet:true,staysOn:true}],
   ['Cargo Transport 1',null,null,['transport'],[],null,{lartFleet:true,staysOn:true}],
   ['Cargo Transport 2',null,null,['transport'],[],null,{lartFleet:true,staysOn:true}],
   ['Cargo Transport 3',null,null,['transport'],[],null,{lartFleet:true,staysOn:true}],
   ['Cargo Transport 4',null,null,['transport'],[],null,{lartFleet:true,staysOn:true}]]}},
 /* Book of Nemesis, printed p.47. Both grand cruisers have Leadership 8; the patrols' is rolled. The Event Horizon's
    torpedoes are rolled on the special torpedo table when she sets up. */
 kravertus:{
  atk:{list:'incursion',rows:[
   ['Event Horizon',8,null,['repulsive'],['caps'],null,{staysOn:true}]]},
  def:{list:'gothic',rows:[
   ['Arbitrum',8,null,['vengeance396'],['trim','nav'],null,{staysOn:true}],
   ['Patrol group Thames',null,null,['firestorm','firestorm','sword'],[],null,{staysOn:true,patrolGroup:'Thames'}],
   ['Patrol group Rhein',null,null,['firestorm','sword','sword'],[],null,{staysOn:true,patrolGroup:'Rhein'}]]}},
 /* Warp Rift 5 p.27-29 (PDF p.28-30). Only the leaders' Leadership and the White Consuls' 9 are printed. The last three rows of each side arrive on a D20. */
 mobeel:{
  atk:{list:'gothic',rows:[
   ['Dominator 1',null,null,['dominator'],[],lead('Admiral Farragutus',9,2,true)],
   ['Dominator 2',null,null,['dominator']],
   ['Gothic 1',null,null,['gothic']],
   ['Gothic 2',null,null,['gothic']],
   ['Dauntless 1',null,null,['dauntless']],
   ['Dauntless 2',null,null,['dauntless']],
   ['Dauntless 3',null,null,['dauntless']],
   ['Dauntless 4',null,null,['dauntless']],
   ['Swords',null,null,['sword','sword','sword','sword']],
   ['Cobras',null,null,['cobra','cobra','cobra','cobra','cobra','cobra']],
   ['White Consuls',9,null,['firestorm','firestorm','firestorm','firestorm']],
   ['Escort Carriers',null,null,['escort501','escort501']],
   ['Defence Monitors',null,null,['dmon','dmon','dmon','dmon']]]},
  def:{list:'incursion',rows:[
   ['Desolator',null,null,['desolator'],['tzeentch','csm265','term268'],lead('Slaughter Admiral Buchanicus',8,1,true)],
   ['Infidels',null,null,['infidel','infidel','infidel','infidel']],
   ['Infidel Reinforcements',null,null,['infidel','infidel','infidel','infidel']],
   ['Iconoclasts',null,null,['iconoclast','iconoclast','iconoclast','iconoclast','iconoclast','iconoclast']],
   ['Styx',null,null,['styx']]]}},
 /* Fanatic Online 34 p.2: only Undeniable, Crown of Steel and Shrouded have a printed Leadership. */
 abhorrence:{
  atk:{list:'corsair',rows:[
   ['Shrouded',9,null,['shadow'],[],lead('Farseer Ithrail',9,1,true)],
   ['Eclipse',null,null,['eclipse']],
   ['Hellebores One',null,null,['hellebore','hellebore','hellebore']],
   ['Hellebores Two',null,null,['hellebore','hellebore','hellebore']],
   ['Aconites',null,null,['aconite','aconite','aconite']],
   ['Nightshades',null,null,['nightshade','nightshade','nightshade','nightshade','nightshade','nightshade']],
   ['Hemlocks',null,null,['hemlock','hemlock','hemlock']]]},
  def:{list:'gothic',rows:[
   ['Crown of Steel',8,null,['tyrant']],
   ['Gothic',null,null,['gothic']],
   ['Lunar',null,null,['lunar']],
   ['Swords',null,null,['sword','sword','sword']],
   ['Undeniable',9,null,['vengeance396'],[],lead('Admiral Ivan Durke',9,1,true)],
   ['Dictator',null,null,['dictator']],
   ['Dauntless',null,null,['dauntless']],
   ['Cobras',null,null,['cobra','cobra','cobra','cobra']],
   ['Firestorms',null,null,['firestorm','firestorm','firestorm']]]}},
 numitor:{
  atk:{list:'incursion',rows:[
   ['Treacherous',9,null,['desecrator'],['khorne','nurgle'],lead('Warmaster Heinrich Bale',9,1,true)],
   ['The Plighted',null,null,['iconoclast','iconoclast','iconoclast','iconoclast']],
   ['Ironclaw',8,null,['murder'],[],lead('Archus the Vile',8,1)],
   ['Excessive',null,null,['carnage']],
   ['Heathen Cry',null,null,['carnage']],
   ['The Nightmares',null,null,['infidel','infidel','infidel','infidel']],
   ['Warsmith of Khorne',8,null,['hades'],[],lead('Balthia the Insane',8,1)],
   ['Deathblade',null,null,['murder']],
   ['Deathskull',null,null,['slaughter']],
   ['Executors of K’lib',null,null,['infidel','infidel','infidel']]]},
  def:{list:'gothic',rows:[
   ['Bloodhawk',9,null,['retribution'],[],lead('Admiral Sankara',9,2,true)],
   ['Formidable',null,null,['dictator'],[],null,{speed:15,noHeading:true}],
   ['Covenanter',null,null,['vengeance396']],
   ['Medulla',null,null,['sword','sword','sword']],
   ['Bellum',null,null,['sword','sword','sword']],
   ['Thalamus',null,null,['cobra','cobra','cobra']],
   ['Minotaur',8,null,['lunar'],['novaSwap'],lead('Fleet-Admiral Baruch',8,2)],
   ['Valiant',null,null,['lunar']],
   ['Guardian',null,null,['dauntless']],
   ['Star of Orion',null,null,['dauntless']],
   ['Thoth Squadron',null,null,['firestorm','firestorm','firestorm','firestorm']]]}
 },
 /* Fanatic Online 26 p.1. The Concubine's profile is printed on its own sheet: batteries 6, torpedoes 8.
    Coldiron's boarding bonus and the shield against the Mark cover every Grey Knights vessel. */
 daemonRun:{
  atk:{list:'incursion',rows:[
   ['Favoured Concubine',9,535,['despoiler'],['slaanesh'],lead('Warmistress Lady Erzsebet Coldiron',9,1,true),{batteries:6,prowTorps:8,slavetaker:true,staysOn:true}],
   ['Daemonette',null,null,['repulsive'],['slaanesh','warpGC283']],
   ['Insatiable',null,null,['devastation']],
   ['Deviant Lust',null,null,['carnage']],
   ['Wanton Desire',null,null,['murder']],
   ['Incubus',null,null,['slaughter']],
   ['Succubus',null,null,['slaughter']],
   ['Sirens of Cruelty',null,null,['infidel','infidel','infidel','infidel']]]},
  def:{list:'banishergk',rows:[
   ['Divine Blade',10,null,['gkbarge'],[],lead('Brother-Captain Andros, Master of the Fleet',10,1,true),{...knights,term55:true}],
   ['Nemesis',null,null,['gkstrike'],[],null,knights],
   ['Valorus',null,null,['gkstrike'],[],null,knights],
   ['Emperor’s Chosen',null,null,['gkstrike'],[],null,knights],
   ['Aegis',null,null,['gkstrike'],[],null,knights],
   ['Hammerhands',null,null,['gkgladius','gkgladius','gkgladius'],[],null,knights],
   ['Bannishers',null,null,['gknova','gknova','gknova'],[],null,knights],
   ['Exorcists',null,null,['gkhunter','gkhunter','gkhunter','gkhunter'],[],null,knights]]}
 },
 /* Warp Rift 28 p.24: ships by class only. No names, Leadership, commanders or points are printed. */
 wayStation:{
  atk:{list:'greentide',rows:[
   ['Terror Kroozer 1',null,null,['terrorship']],
   ['Terror Kroozer 2',null,null,['terrorship']],
   ['Kill Kroozer',null,null,['killkroozer']],
   ['Savages',null,null,['savage','savage','savage','savage']],
   ['Ravagers',null,null,['ravager','ravager','ravager','ravager']],
   ['Onslaughts',null,null,['onslaught','onslaught','onslaught','onslaught']],
   ['Ramships',null,null,['brute','brute','brute','brute','brute','brute']]]},
  def:{list:'gothic',rows:[
   ['Dominator A',null,null,['dominator']],
   ['Escorts A',null,null,['sword','sword','firestorm']],
   ['Dominator B',null,null,['dominator']],
   ['Escorts B',null,null,['sword','sword','firestorm']],
   ['Cargo',null,null,['transport','transport','transport','transport','transport','transport']]]}
 },
 /* Warp Rift 20 p.25. No points are printed, so hulls keep their XR cost. "No upgrades": the cruisers are the one bio-cruiser
    strain that is free. Weapons, in points: hive ships 90 of 100, 110 of 120 and 110 of 120; cruisers 30 of 50 and of 40.
    Shadowsun has the usual one re-roll and Aun'va adds two. */
 arcianr:{
  atk:{list:'kororvesh',rows:[
   ['Aspiration',10,null,['custodian'],[],lead('Commander Shadowsun & Aun’va',10,3,true),{aspiration:true}],
   ['Wardens',null,null,['warden5','warden5','warden5']],
   ['Starsong',8,null,['protector']],
   ['Destiny',7,null,['protector']],
   ['Long Reach',8,null,['hero4']],
   ['Progress',8,null,['explorer4']],
   ['Orcas',null,null,['orca4','orca4','orca4']],
   ['Defenders',8,null,['defender62','defender62','defender62']],
   ['Castellans',7,null,['castellan','castellan','castellan','castellan']],
   ['Convoy',null,null,Array(5).fill('transport')]]},
  def:{list:'hivefleet',rows:[
   ['Hive Ship One',null,null,['charybdis'],['acid2x'],null,{force:1}],
   ['Hive Ship Two',null,null,['charybdis'],['acid2x','plasma3x'],null,{force:1}],
   ['Escort Drones One',null,null,['edrone','edrone'],[],null,{force:1}],
   ['Escort Drones Two',null,null,['edrone','edrone'],[],null,{force:1}],
   ['Bio-Cruiser One',null,null,['guardian'],[],null,{force:2}],
   ['Bio-Cruiser Two',null,null,['guardian'],[],null,{force:2}],
   ['Vanguard Drones One',null,null,['vdrone','vdrone','vdrone'],[],null,{force:2}],
   ['Vanguard Drones Two',null,null,['vdrone','vdrone','vdrone'],[],null,{force:2}],
   ['Kraken Drones',null,null,['kraken','kraken'],[],null,{force:2}],
   ['Hive Ship Three',null,null,['charybdis'],['acid2x','plasma3x','cysts62'],{title:'Hive Mind',ld:9,rerolls:1,pts:0,first:true},{force:3,ldFix:9}],
   ['Escort Drones Three',null,null,['edrone','edrone','edrone'],[],null,{force:3}],
   ['Kraken Drones Three',null,null,['kraken','kraken','kraken'],[],null,{force:3}]]}
 },
 /* BFG Magazine 8 p.22. No points are printed, so hulls keep their XR cost. The 150 and 300 points of escorts are chosen
    at set-up. The Harbinger is a Chaos Marine battle barge; the Arbites cruiser flies assault boats, not Thunderhawks. */
 executionHour:{
  atk:{list:'incursion',rows:[
   ['Charybdis',8,null,['murder']],
   ['Infidel Squadron One',8,null,['infidel','infidel','infidel','infidel','infidel']],
   ['Infidel Squadron Two',8,null,['infidel','infidel','infidel','infidel','infidel']],
   ['Virulent',8,null,['slaughter'],['nurgle'],lead('Bulus Sirl',8,1),{hatesMacharius:true}],
   ['Scylla',9,null,['styx']],
   ['Kali',7,null,['slaughter']],
   ['Planet Killer',10,null,['pk102'],[],lead('Abaddon the Despoiler',10,2,true),{worldKiller:true}],
   ['Harbinger of Doom',10,null,['smbarge']],
   ['Deathlord',10,null,['desolator']],
   ['Despoiler',10,null,['desolator']]]},
  def:{list:'gothic',rows:[
   ['Lord Solar Macharius',7,null,['dictator'],[],null,{macharius:true}],
   ['Drachenfels',9,null,['gothic']],
   ['Graf Orlock',8,null,['lunar']],
   ['Borodino',8,null,['lunar']],
   ['Inviolable Retribution',9,null,['smstrike'],[],null,{retribution:true,assault927:true}],
   [['Pegasus','Achilles'],[7,7],null,['sword','sword']],
   ...[1,2,3].map(i=>['Evacuation Convoy '+i,null,null,Array(5).fill('transport'),[],null,{evacuee40126:true,quest:-1}])]}
 },
 /* Warp Rift 44 p.15. No points are printed, so hulls keep their XR cost; a transport counts as 50. */
 norduun:{
  atk:{list:'gothic',rows:[
   ['Vengeance',9,null,['vengeance396'],['gunn'],lead('Admiral',9,1),{grandCruiser:true,force:'imperial'}],
   ['Cobra Squadron',null,null,['cobra','cobra','cobra','cobra'],[],null,{force:'imperial'}]]},
  def:{list:'incursion',rows:[
   ['Desolator',9,null,['desolator'],['sensor'],lead('Chaos Warmaster',9,1),{force:'A'}],
   ['Endurance',null,null,['endurance'],[],null,{force:'A'}],
   ['Infidel Squadron',null,null,['infidel','infidel','infidel'],[],null,{force:'A'}],
   ['Inferno',null,null,['inferno'],[],null,{force:'B'}],
   ['Dauntless Squadron',null,null,['dauntless','dauntless'],['dauntFish'],null,{force:'B'}],
   ['Iconoclast Squadron',null,null,['iconoclast','iconoclast','iconoclast'],[],null,{force:'B'}],
   ['Convoy',null,600,Array(12).fill('transport'),[],null,{force:'convoy',norduunCargo:true,quest:1}]]}
 },
 antioc:{
  atk:{list:'gothic',rows:[
   ['Emperor’s Hammer',8,245,['overlord'],['moreAA']],
   [['Macedon','Agrippa'],[9,8],[110,110],['dauntless','dauntless']],
   ['Sons of Ogala',7,200,['cobra','cobra','cobra','cobra','firestorm','firestorm']]]},
  def:{list:'incursion',rows:[
   ['Treacherous',8,430,['desecrator'],['tzeentch'],attalidLord],
   ['Bringer of Despair',7,240,['repulsive'],[],null,{lanceRange:45}],
   ['Reign of Terror',7,245,['hecate']],
   ['Dangerous Wind',8,190,['devastation']],
   ['Deathbane',9,190,['devastation']],
   ['Raining Death',7,180,['carnage']],
   ['Queen’s Consort',8,170,['murder'],['lance83']],
   ['Skullbreakers',8,135,['idolator','idolator','idolator']],
   ['Stabbing Screams',8,90,['iconoclast','iconoclast','iconoclast']],
   ['Destructors',6,120,['infidel','infidel','infidel']]]}
 }
}
export const printedFleet=(key,team,attack)=>{
 const side=printedRosters[key][attack?'atk':'def']
 return {team,list:side.list,cmd:false,units:side.rows.map(([,,,ships,up])=>({ships:[...ships],up:[...(up||[])]}))}
}
/* After muster: units stand in row order, so names, Leadership, points and the commander go on by position. */
export function seatPrinted(key,units,attack,seatCommander){
 printedRosters[key][attack?'atk':'def'].rows.forEach(([name,ld,pts,ships,,cmd,traits],i)=>{
  const u=units[i],each=Array.isArray(name)
  u.name=each?name.join(' & '):name
  if(pts!=null)u.pts=each?pts.reduce((a,b)=>a+b,0):pts
  u.ships.forEach((s,j)=>{
   s.name=each?name[j]:ships.length>1?name+' '+(j+1):name
   if(ld!=null)s.ld=each?ld[j]:ld
   if(pts!=null)s.pts=each?pts[j]:pts/ships.length
   if(traits)Object.assign(s,traits)
   if(traits?.lanceRange)for(const w of s.weapons)if(w.lance)w.range=traits.lanceRange
   if(traits?.batteries)for(const w of s.weapons)if(w.fp)w.fp=traits.batteries
   if(traits?.prowTorps)s.weapons.push({name:'Prow torpedoes',arc:'front',mount:'prow',torp:traits.prowTorps,speed:30,loaded:true})
  })
  if(cmd)seatCommander(u.ships[0],{...cmd})
 })
}
