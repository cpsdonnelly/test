/* Fleets printed ship by ship for one battle. Row: name, Leadership, printed points, hulls, refits, commander.
   BFG Magazine 18 p.3 (PDF p.5). The page puts the Agrippa "in division with" herself; the Macedon is the only
   other light cruiser in the flotilla, so she is read as the partner. */
const attalidLord={title:'Chaos Lord of Tzeentch',ld:8,rerolls:1,pts:0}
/* BFG Magazine 12 p.14-16 (PDF p.16-18). Only the leaders' Leadership is printed; the rest is rolled. No points
   are printed, so the hulls keep their XR cost. Groups arrive as the map on p.17 shows. */
const lead=(title,ld,rerolls,first)=>({title,ld,rerolls,pts:0,first})
export const printedRosters={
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
 antioc:{
  atk:{list:'gothic',rows:[
   ['Emperor’s Hammer',8,245,['overlord'],['moreAA']],
   [['Macedon','Agrippa'],[9,8],[110,110],['dauntless','dauntless']],
   ['Sons of Ogala',7,200,['cobra','cobra','cobra','cobra','firestorm','firestorm']]]},
  def:{list:'incursion',rows:[
   ['Treacherous',8,430,['desecrator'],['tzeentch'],attalidLord],
   ['Bringer of Despair',7,240,['repulsive']],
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
   if(s.cls==='repulsive')for(const w of s.weapons)if(w.lance)w.range=45
  })
  if(cmd)seatCommander(u.ships[0],{...cmd})
 })
}
