/* Magazine 4's Treasure Fleet: transports lie inert in orbit until a raid or boarding takes one. */
const gone=s=>s.dead||s.disengaged
const fights=(s,team)=>s.team===team&&!s.treasure&&!s.fixed&&!gone(s)&&(!s.off||s.unit?.reserve)
export const inPlay=(ships,team)=>ships.some(s=>fights(s,team))
/* Inert hulls, and any that slip away on a Leadership test, go to whoever holds the table. */
export function treasureTally(ships,atk){
 const a=inPlay(ships,atk),d=inPlay(ships,1-atk),holder=a===d?null:a?atk:1-atk,score=[0,0]
 for(const s of ships)if(s.treasure&&!s.dead){
  const team=s.inert||s.slipped?holder:s.team
  if(team===atk)score[0]++
  else if(team===1-atk)score[1]++
 }
 return score
}
/* False when the ship is not treasure, or the raider already owns it. */
export const canSeize=(from,t)=>!!t?.treasure&&!t.dead&&from?.team===1-t.team
/* Raiders want the hulls whole. The defender only fires on one that has been taken. */
export const sparesTreasure=(t,raiding)=>!!t.treasure&&(t.inert||raiding)
/* What a place is worth to a ship that could take, retake or save a transport. */
export function treasureAim(ships,s,x,z,near){
 const live=ships.filter(q=>!q.dead&&!q.off)
 if(s.treasure)return s.inert?0:-60*Math.max(0,...live.filter(q=>q.team!==s.team&&!q.treasure).map(q=>near(s,x,z,q.x,q.z,1.5)))
 return s.low||s.fixed?0:120*Math.max(0,...live.filter(q=>canSeize(s,q)).map(q=>near(s,x,z,q.x,q.z,s.base+q.base)))
}
