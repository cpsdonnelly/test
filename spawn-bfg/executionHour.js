/* Execution Hour, BFG Magazine 8 p.21-23: fifteen transports flee Belatis while the Planet Killer comes to destroy it.
   Chaos attacks from the right edge and moves first; the Imperial edge is on the left. */
export const executionHour={planetGap:7.5,picket:4.5,orbitHeld:3,noPull:3,laserTurn:2,missileTurn:3,plagueTurn:4,
 semperTurn:5,semperLd:8,imperialEscorts:150,chaosEscorts:300,squadron:6}
export const orbitals=['dock','station','station','lplat','lplat','wplat','wplat']
export const siloWaves=[{cls:'silo',turn:2},{cls:'silo',turn:2},{cls:'silo',turn:2},
 {cls:'msilo',turn:3},{cls:'msilo',turn:3},{cls:'msilo',turn:3}]
/* The page says "any class". Each escort is bought in turn; squadrons hold up to six of one class. */
export const escortClasses={imperial:['sword','firestorm','falchion','cobra','viper'],chaos:['infidel','iconoclast','idolator']}
export const escortSquadrons=picks=>[...new Set(picks)].flatMap(cls=>{
 const n=picks.filter(c=>c===cls).length,max=executionHour.squadron
 return Array.from({length:Math.ceil(n/max)},(_,i)=>Array.from({length:Math.min(n-i*max,max)},()=>cls))
})
export const defaultEscorts=(classes,points,price)=>Array.from({length:Math.floor(points/price(classes[0]))},()=>classes[0])
export const heldInOrbit=(s,turn)=>!!s.evacuee40126&&turn<executionHour.orbitHeld
export const sparedPull=(imperial,turn)=>imperial&&turn<=executionHour.noPull
/* Laser silos stay hidden until they have fired. */
export const siloHidden=s=>s.cls==='silo'&&!!s.belatisSilo&&!s.openedFire
/* The Planet Killer may not move past the world while it stands. Chaos comes from the right. */
export const barredPast=(killer,world,fallen,x)=>killer&&!!world&&!fallen&&x<world.x
export function evacuationTally(ships){
 const all=ships.filter(s=>s.evacuee40126),out=all.filter(s=>s.escaped&&!s.dead).length
 const lost=all.filter(s=>s.dead||(s.off||s.disengaged)&&!s.escaped).length
 return {total:all.length,out,lost,left:all.length-out-lost}
}
/* The printed table. side: 1 Imperial, -1 Chaos, 0 draw. A destroyed Planet Killer overrides the other columns. */
export function executionResult(out,worldLost,killerLost){
 if(killerLost)return {side:1,text:'Imperial major victory'}
 const row=out<=5?0:out<=10?1:2
 return worldLost?[{side:-1,text:'Chaos victory'},{side:-1,text:'Chaos minor victory'},{side:0,text:'Draw'}][row]
  :[{side:0,text:'Draw'},{side:1,text:'Imperial minor victory'},{side:1,text:'Imperial victory'}][row]
}
/* 1 is best for Chaos, -1 for the Empire. */
export function executionProgress(ships,killer,worldLost){
 const t=evacuationTally(ships);if(!t.total)return 0
 const saved=(t.out-t.lost)/t.total,fear=killer?.dead?-.5:0
 return Math.max(-1,Math.min(1,.4*Number(worldLost)-.6*saved+fear))
}
