/* Evacuation of Sy'Lkell, BFG Magazine 19 p.12-13: Merchants load on the planet while a Planetary Assault goes on. */
export const loadRules={share:500,award:150,firstWake:2,ld:1}
/* One Merchant for every full 500 points of attackers. */
export const merchantsFor=points=>Math.floor(points/loadRules.share)
/* "a roll of 6 ... 5+ in Turn 3, 4+ in Turn 4, etc." Null before the second turn. */
export const wakeNeed=turn=>turn<loadRules.firstWake?null:Math.max(1,8-turn)
export const loading=ships=>ships.filter(s=>s.evacuee&&s.standby136&&!s.dead)
export const pinned=(ships,team,def)=>team===def&&loading(ships).length>0
export const evacuationScore=(ships,hurt)=>ships.reduce((n,s)=>n+(s.evacuee&&s.disengaged&&!s.dead?(hurt(s)?loadRules.award/2:loadRules.award):0),0)
/* A Merchant under way makes for the closest table edge, and waits just inside it for the last to load. */
export function edgeRun(x,z,w,h,waiting){
 const left=Math.min(w-Math.abs(x),h-Math.abs(z))
 return waiting?-65*Math.abs(left-.8):-65*Math.max(0,left)
}
