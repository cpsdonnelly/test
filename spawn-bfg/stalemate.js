/* A battle printed without a turn limit lasts until a fleet leaves or is destroyed. Two survivors can circle for ever,
   their shields taking every hit, so an AI fleet breaks off once the fight has stalled. Turns are full game turns. */
const QUIET=8, LONGER=6, STEP=.05
export const strength=(ships,team)=>ships.reduce((n,s)=>n+(s.team===team&&!s.dead&&!s.escaped&&!s.disengaged?(s.pts||0)*s.hp/(s.maxHp||1):0),0)
/* Called every turn: when hits were last lost, or a side last moved nearer its goal. Repairs don't count as progress. */
export function watch(g,progress){
 const hp=g.ships.reduce((n,s)=>n+(s.dead||s.escaped||s.disengaged?0:s.hp),0),now=g.lull
 if(!now||hp<now.hp||Math.abs(progress-now.progress)>=STEP)g.lull={hp,progress,turn:g.turn}
 return g.turn-g.lull.turn
}
export const stalled=g=>!!g.lull&&g.turn-g.lull.turn>=QUIET
/* Only stations and other fixed pieces are left, and none of them can finish the other: both fleets have gone. */
export const onlyFixed=(g,alive)=>stalled(g)&&g.ships.every(s=>s.dead||s.disengaged||s.escaped||(alive(s)?s.fixed:!s.unit?.reserve))
/* The weaker fleet leaves first (level: the attacker). If it can't get away and both sides are AI, the other leaves too. */
export function breaksOff(g,team,{atk,otherAI}){
 const quiet=g.lull?g.turn-g.lull.turn:0
 if(!stalled(g))return false
 const own=strength(g.ships,team),foe=strength(g.ships,1-team)
 return own<foe||own===foe&&team===atk||otherAI&&quiet>=QUIET+LONGER
}
