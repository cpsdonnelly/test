/* The Port Maw Blockade, Fanatic Online 28 p.1-2. Numbers and sums only; distances in metres of table. */
export const maw={edge:1.5,gap:6,strip:1.5,ring:3,layers:2,rolls:2,share:.25,moons:2,hulls:['styx','devastation'],many:15,some:10}
/* The strip to be mined: 60cm past the attackers' own 15cm, and 15cm deep. */
export const mawStrip=half=>{const x1=half-maw.edge-maw.gap;return {x0:x1-maw.strip,x1}}
export const inMawStrip=(x,half)=>{const s=mawStrip(half);return x>=s.x0-1e-6&&x<=s.x1+1e-6}
/* Cruisers beyond the needed number are the player's to choose from; bays carry the mines. */
export const mineCruisers=ships=>ships.filter(s=>maw.hulls.includes(s.cls))
const layers=ships=>ships.filter(s=>s.minelayer)
export function mawTally(ships,mines){const all=layers(ships);return {mines:mines||0,all:all.length,left:all.filter(s=>!s.dead).length}}
/* The printed table. side: 'a', 'd' or null for the draw. */
export function mawVerdict({mines,all,left}){
 if(mines>=maw.many)return left===all?{side:'a',text:'Major Victory'}:left?{side:'a',text:'Minor Victory'}:{side:null,text:'Draw'}
 if(mines>=maw.some&&left===all)return {side:'a',text:'Minor Victory'}
 return left?{side:'d',text:'Minor Victory'}:{side:'d',text:'Major Victory'}
}
export const mawSide=(t,atk)=>{const v=mawVerdict(t).side;return v===null?null:v==='a'?atk:1-atk}
export const mawLine=t=>{const v=mawVerdict(t);return (v.side==='a'?'Attacker · ':v.side==='d'?'Defender · ':'')+v.text+' · '+t.mines+' mines in the area · '+t.left+'/'+t.all+' minelayers survive'}
/* How far along the attackers are, for the AI: mines towards fifteen, and hull left on the minelayers. */
export function mawProgress(ships,mines){
 const all=layers(ships);if(!all.length)return 0
 const hull=all.reduce((n,s)=>n+(s.dead?0:.4+.6*s.hp/s.maxHp),0)/all.length
 return .6*Math.min(1,(mines||0)/maw.many)-.7*(1-hull)
}
