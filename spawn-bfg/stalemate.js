/* A battle printed without a turn limit lasts until a fleet leaves or is destroyed, so two survivors can circle for ever
   with their shields taking every hit. Between two AIs a stalled battle is called: the mission's own goal decides it, or
   victory points, and a lead under a tenth is a draw. Turns are full game turns. */
const QUIET=8, STEP=.05, LEAD=.1
/* Called every turn: when hits were last lost, or a side last moved nearer its goal. Repairs don't count as progress. */
export function watch(g,progress){
 const hp=g.ships.reduce((n,s)=>n+(s.dead||s.escaped||s.disengaged?0:s.hp),0),now=g.lull
 if(!now||hp<now.hp||Math.abs(progress-now.progress)>=STEP)g.lull={hp,progress,turn:g.turn}
 return g.turn-g.lull.turn
}
export const stalled=g=>!!g.lull&&g.turn-g.lull.turn>=QUIET
/* Only stations and other fixed pieces are left, and none of them can finish the other: both fleets have gone. */
export const onlyFixed=(g,alive)=>stalled(g)&&g.ships.every(s=>s.dead||s.disengaged||s.escaped||(alive(s)?s.fixed:!s.unit?.reserve))
/* Too close to call: the lead is under a tenth of the higher score. */
export const level=(a,b)=>Math.abs(a-b)<LEAD*Math.max(a,b)||a===b
