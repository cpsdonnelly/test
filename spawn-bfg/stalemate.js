/* A battle printed without a turn limit lasts until a fleet leaves or is destroyed, so two survivors can circle for ever
   with their shields taking every hit. Between two AIs a stalled battle is called: the mission's own goal decides it, or
   victory points. A lead of up to a tenth of the score, or a hundredth of the larger points limit, is a draw. Turns are full game turns. */
const QUIET=8, STEP=.05, TENTH=10, HUNDREDTH=100
/* Called every turn: when hits were last lost, or a side last moved nearer its goal. Repairs don't count as progress. */
export function watch(g,progress){
 const hp=g.ships.reduce((n,s)=>n+(s.dead||s.escaped||s.disengaged?0:s.hp),0),now=g.lull
 if(!now||hp<now.hp||Math.abs(progress-now.progress)>=STEP)g.lull={hp,progress,turn:g.turn}
 return g.turn-g.lull.turn
}
/* How far a quiet spell has run towards the battle being called, 0 to 1. */
export const quiet=g=>g.lull?Math.min(1,(g.turn-g.lull.turn)/QUIET):0
export const stalled=g=>!!g.lull&&g.turn-g.lull.turn>=QUIET
/* Only stations and other fixed pieces are left, and none of them can finish the other: both fleets have gone. */
export const onlyFixed=(g,alive)=>stalled(g)&&g.ships.every(s=>s.dead||s.disengaged||s.escaped||(alive(s)?s.fixed:!s.unit?.reserve))
/* Rulebook missions won on victory points, where XR prints no number of turns: the turn limit is ours, so a close score
   when it runs out is a draw. Printed limits, magazine missions and missions with their own goal stay as written. */
export const ON_POINTS=new Set('fleet engage escalation storm clashline ambush spaceport rescue surprise136 bait parol132 convoy'.split(' '))
export const ourTimeUp=(scen,turn,max)=>turn>max&&ON_POINTS.has(scen)
/* Objectives: a lead of up to a tenth of all there are, rounded down. 3 to 2 of five wins; one point of Domination's ten does not. */
export const evenCount=(a,b,total)=>Math.abs(a-b)<=Math.floor(total/TENTH)
/* Too close to call: the lower score plus a tenth of the higher, rounded up, reaches the higher. So 0 to 1 is a draw.
   Or the lead is no more than a hundredth of the larger fleet's points limit: 15 points in a raid of 750 against 1,500. */
export const level=(a,b,limits=[])=>Math.ceil(Math.min(a,b)+Math.max(a,b)/TENTH)>=Math.max(a,b)
 ||Math.abs(a-b)*HUNDREDTH<=Math.max(0,...limits.filter(Number.isFinite))
