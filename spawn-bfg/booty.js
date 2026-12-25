/* Capture the Hulk, Book of Nemesis p.55. Numbers and sums only; metres from the table's centre. */
export const booty={hits:3,base:.15,escape:500,destroy:-400,band:1.5}
/* The page draws a 15cm band along each long edge. flip swaps them when the roll's winner takes the other one. */
export function bootyZone(team,flip){const far=!!team!==!!flip;return [{x0:-9,x1:9,z0:far?-6:4.5,z1:far?-4.5:6,yaw:far?Math.PI:0,div:0}]}
export const bootyShip=ships=>ships.find(s=>s.booty)
/* 500 for leaving with it, minus 400 for the side that destroys its carrier. Anything else that kills the carrier costs nobody. */
export function bootyScore(ships,team){
 const s=bootyShip(ships);if(!s)return 0
 if(s.dead)return s.bootyKiller===team?booty.destroy:0
 return s.off&&s.team===team?booty.escape:0
}
export function bootyReport(ships,atk){
 const s=bootyShip(ships)
 return !s?'Booty never found':s.dead?'Booty destroyed'+([0,1].includes(s.bootyKiller)?' · −400 VP to the side that did it':''):s.off?'Booty taken by '+s.name+' · +500 VP':'Booty aboard '+s.name+', still on the table'
}
