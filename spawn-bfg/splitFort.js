/* Star Fort Assault, Tactica Voidis p.83: one star fort, two owners. Both halves read the same four quadrants. */
/* The two highest dice belong to whoever set up first; a tie across the middle decides nothing, so it is rolled again. */
export function shareQuadrants(roll){
 for(;;){
  const dice=Array.from({length:4},()=>roll()),order=[0,1,2,3].sort((a,b)=>dice[b]-dice[a])
  if(dice[order[1]]!==dice[order[2]])return {dice,first:order.slice(0,2).sort(),second:order.slice(2).sort()}
 }
}
const hits=(f,own)=>own.reduce((n,i)=>n+f.q[i].hp,0)
/* The Basilica answers to the side with more hits left in its two quadrants; level, to nobody. */
export const holdsBasilica=(f,own)=>hits(f,own)>hits(f,[0,1,2,3].filter(i=>!own.includes(i)))
export const quadrantScore=(f,own)=>own.reduce((n,i)=>n+(f.q[i].hp?f.q[i].hp<=6?100:0:200),0)
/* Zones 1 and 2: 60cm by 30cm corners at one short end, bows along the long edge towards the fort. */
export const cornerPair=(top,right,w,h)=>({x0:right?w-6:-w,x1:right?w:6-w,z0:top?-h:h-3,z1:top?3-h:h,yaw:right?Math.PI/2:-Math.PI/2,div:0})
