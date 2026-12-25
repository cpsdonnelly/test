/* Pursuit at Resvar Six, Fanatic Magazine 1 p.26-27: Demiurg traders run for the Tau edge.
   Cruiser Crash at Hydrass comes first; the Tau who live through it may arrive late here. */
export const resvar={edge:1,sight:30,orcas:3,start:{x0:-7.5,x1:-3,z:2}}
const kin=s=>!!s.demi499&&!s.token,shy=s=>kin(s)||s.cls==='dhow488'
const lost=s=>s.dead||s.hulk||s.hp<=0
/* "On a roll of 6, with the required roll reducing by one after every game turn (5+ in Turn 3...)" */
export const lateNeed=turn=>turn<2?null:Math.max(1,8-turn)
/* One Stronghold, or two Bastions. */
export function tradersIssue(classes){
 const n=c=>classes.filter(q=>q===c).length,big=n('strong499'),small=n('bast499')
 return big===1&&!small||small===2&&!big?'':'Printed force · one Demiurg Stronghold or two Bastions'
}
export const traders=ships=>ships.filter(kin)
export const running=ships=>traders(ships).filter(s=>!lost(s)&&!s.escaped&&!s.off&&!s.disengaged)
/* Attacking capital ships within 30cm of a Demiurg ship or a Dhow. */
export const safeTraders=ships=>traders(ships).filter(s=>!lost(s)&&(s.escaped||!s.off&&!s.disengaged))
export function witnesses(ships,atk,cm){
 const seen=ships.filter(s=>s.team!==atk&&shy(s)&&!lost(s)&&!s.off)
 return ships.filter(s=>s.team===atk&&!s.escort&&!s.fixed&&!s.sawDemiurg&&!lost(s)&&!s.off&&seen.some(q=>cm(s,q)<=resvar.sight))
}
/* A Demiurg still under way once every attacker is gone is safe too.
   The two Major Victories and the Attacker's Victory change renown only; victory points name the winner. */
export function resvarBonus(ships,atk,crippled){
 const own=traders(ships),dead=own.filter(lost),safe=safeTraders(ships),saw=ships.filter(s=>s.team===atk&&s.sawDemiurg)
 if(own.length&&dead.length===own.length){
  return saw.some(s=>s.fledEdge&&!lost(s))?{side:1,renown:2,text:'Attacker’s Major Victory'}:{side:1,renown:1,text:'Attacker’s Victory'}
 }
 const clear=safe.length===own.length&&own.length>0||own.length===2&&safe.length===1&&dead.length===1&&!crippled(safe[0])
 return clear&&saw.every(lost)?{side:-1,renown:2,text:'Defender’s Major Victory'}:null
}
/* Tau who lived through the first battle: criticals mended, hull as it was. Orcas need an Explorer to carry them. */
export function survivorRows(units,tau){
 const rows=units.filter(u=>u.team===tau).map(u=>({name:u.name,escort:!!u.escort,ships:u.ships.filter(s=>!lost(s)&&!s.fixed).map(s=>({cls:s.cls,name:s.name,hp:s.hp,max:s.maxHp,ld:s.ld}))})).filter(r=>r.ships.length)
 const berths=resvar.orcas*rows.flatMap(r=>r.ships).filter(s=>s.cls==='explorer4').length
 const orcas=rows.flatMap(r=>r.ships).filter(s=>s.cls==='orca4').slice(0,berths)
 return rows.map(r=>({...r,ships:r.ships.filter(s=>s.cls!=='orca4'||orcas.includes(s))})).filter(r=>r.ships.length)
}
/* "Capital ships with sustained damage may only repair D2 Hits before entering play" */
export const mended=(s,escort,roll)=>escort?s.hp:Math.min(s.max,s.hp+(s.hp<s.max?roll:0))
