/* Raid, Second Scenario, Warp Rift 28 p.24: Orks come for a way station while three Imperial groups wait to jump. */
export const wayStation={battery:8,wing:3,gap:2,halfZone:3,dir:1}
/* Two warship groups, each a cruiser and her escorts, and the cargo ships, in roster order. */
export const jumpGroups=['A','A','B','B','Cargo']
/* A group tests for its first All Ahead Full only. Once one unit has passed, the rest follow; the second burn is free. */
export const burnsFree=(ships,s,turn)=>!!s.jumpGroup&&(s.burns===1||ships.some(q=>q.jumpGroup===s.jumpGroup&&q.groupBurn===turn))
/* Settled as the movement phase closes: burns made in a row toward the jump edge. */
export const burnCount=(s,facing)=>s.order==='aaf'&&facing*wayStation.dir>.5?(s.burns||0)+1:0
export const jumped=s=>s.burns>=2
export const postOf=ships=>ships.find(s=>s.wayPost)
/* Three fighters and three bombers; what it can still launch is split evenly. */
export const wings=n=>Array.from({length:n},(_,i)=>i<Math.ceil(n/2)?'F':'B')
export const postFallen=(ships,raiders)=>!!postOf(ships)&&(!!postOf(ships).dead||!raiders)
