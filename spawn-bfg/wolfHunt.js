/* Wolf Hunt, Warp Rift 13 p.36-37: one of two sister cruisers is a traitor, and nobody knows which until turn three. */
export const wolfRules={signal:3,dearest:185}
/* 500 points of transports at XR prices; a heavy may be at most a third of the capacity. */
const cost={decoy502:60,escort501:60,bulk500:40,clip500:20,armed500:10},holds={decoy502:1,escort501:1,bulk500:2,clip500:.5,armed500:.5}
const groups={bulk500:1,clip500:3,armed500:3,decoy502:2,escort501:2}
export const wolfConvoys=[
 ['Four Q-ships, four escort carriers, one clipper',{decoy502:4,escort501:4,clip500:1}],
 ['Six Q-ships, two escort carriers, two armed freighters',{decoy502:6,escort501:2,armed500:2}],
 ['Three Q-ships, two escort carriers, two heavy transports, six clippers',{decoy502:3,escort501:2,bulk500:2,clip500:6}]]
export const convoyCost=mix=>Object.entries(mix).reduce((n,[k,v])=>n+cost[k]*v,0)
export const convoyLegal=mix=>3*(mix.bulk500||0)*holds.bulk500<=Object.entries(mix).reduce((n,[k,v])=>n+holds[k]*v,0)
export function convoySquadrons(mix){
 return Object.entries(mix).flatMap(([cls,n])=>Array.from({length:Math.ceil(n/groups[cls])},(_,i)=>Array.from({length:Math.min(n-i*groups[cls],groups[cls])},()=>cls)))
}
/* The commander's cruiser and the first other of its class. */
export function sisterShips(ships,flag){
 const twin=flag&&ships.find(s=>s!==flag&&s.cls===flag.cls)
 return twin?[flag,twin]:null
}
/* What the Wolves may know: either sister before the signal, the traitor alone after it. */
export const suspects=(ships,turn)=>ships.filter(s=>s.sister&&(turn<wolfRules.signal||s.turncoat))
export const catchable=(t,turn)=>!!t.turncoat&&turn>=wolfRules.signal
export const sparesSuspect=(t,turn,hurt)=>!!t.sister&&hurt&&(turn<wolfRules.signal||t.turncoat)
const gone=s=>s.dead||s.off||s.disengaged||s.escaped
/* Undefined while the hunt is on. Null: she slipped away by another edge. */
export function huntWinner(ships,atk,hunters){
 const t=ships.find(s=>s.turncoat);if(!t)return undefined
 if(t.seized)return atk
 if(t.dead||t.escaped||!hunters)return 1-atk
 return gone(t)?null:undefined
}
