/* Ahriman's Arrival, BFG Magazine 6 p.19-21: the sorcerer's powers and the two subplots. Data and sums only. */
export const sorcery={ward:15,horde:6,vanguard:300,arrives:2}
/* The Daemonic Horde: a D6 of dice, each against the target's armour. */
export function hordeHits(armour,roll){
 const n=roll(),dice=Array.from({length:n},()=>roll())
 return {dice,hits:dice.filter(v=>v>=armour).length}
}
/* "at least half its gunnery and lance firepower": the fewest guns that reach half, biggest first. */
export function wrathGuns(guns,bearing){
 const weight=w=>(w.fp||0)+(w.lance||0),need=guns.reduce((n,w)=>n+weight(w),0)/2,picked=[]
 let sum=0
 for(const w of [...bearing].sort((a,b)=>weight(b)-weight(a))){if(sum>=need)break;picked.push(w);sum+=weight(w)}
 return picked
}
/* Blood Bond: a capital crippled or lost since the last turn steadies the others for one turn. */
export function bloodBond(capitals,bad){
 const fresh=capitals.filter(s=>bad(s)&&!s.bondSeen)
 for(const s of capitals){s.bonded=fresh.length>0&&!fresh.includes(s);if(fresh.includes(s))s.bondSeen=true}
 return fresh.length>0
}
export const bondKept=(capitals,bad)=>capitals.filter(bad).length*2<capitals.length
/* The page's Chaos opening force: units that fit in 300 points, dearest first, at least one. */
export function vanguardOf(units,cap=sorcery.vanguard){
 const out=[];let left=cap
 for(const u of [...units].sort((a,b)=>b.pts-a.pts))if(u.pts<=left&&out.length<units.length-1){out.push(u);left-=u.pts}
 return out
}
