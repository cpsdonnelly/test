/* Assassination, Warp Rift 10: the defender names targets worth up to a third of the fleet; losing them all loses the battle. */
export const markedShare=3
export const markedOut=s=>!!(s.dead||s.disengaged||s.off)
export const markRoom=(units,total)=>total/markedShare-units.filter(u=>u.marked).reduce((n,u)=>n+u.pts,0)
/* Units still open to be named. With nothing small enough, the cheapest one has to do. */
export function markable(units,total){
 const room=markRoom(units,total),open=units.filter(u=>!u.marked&&u.pts<=room)
 if(open.length||units.some(u=>u.marked))return open
 return units.slice().sort((a,b)=>a.pts-b.pts).slice(0,1)
}
export function marksFallen(ships){const m=ships.filter(s=>s.marked);return !!m.length&&m.every(markedOut)}
export function marksProgress(ships,atk){
 const m=ships.filter(s=>s.marked);if(!m.length)return 0
 const v=m.reduce((n,s)=>n+(markedOut(s)?1:.7*(1-s.hp/s.maxHp)),0)/m.length
 return m[0].team===atk?-v:v
}
/* Rear Guard Action, Warp Rift 28: a ship that leaves with under half its hits lost pays in full, any other pays nothing. */
export const routPaid=s=>!!s.disengaged&&!s.dead&&s.hp>s.maxHp/2
export const routFree=s=>!!s.disengaged&&!s.dead&&!routPaid(s)
/* The second salvo's roll of twelve counts as this on the critical table. */
export const strainedCritical=11
