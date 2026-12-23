// Display only; no target selection, rolling, or settlement when opening INFO.
const duties=['','Lose fewer ships to destruction or crippling than the enemy.',
 'Win the battle.', 'Draw fire with the decoy.', 'Keep the sacred vessel alive and uncrippled.',
 'Cripple or destroy the prize. An explosion cancels the reward.', 'Keep the experimental ship alive and uncrippled.',
 'Keep a transport uncrippled and the enemy convoy bonus at or below 5% of their fleet limit.',
 'Preserve at least half your cargo capacity.', 'Keep a colony ship alive and deny the enemy control of the field.',
 'Use your cargo ships to destroy a capital or six escorts.', 'Survey at least half the terrain features with your cargo ships.', 'Retain the treasure.']
export function assignments(g,objectives,quests,sideTask){
 const lines=[],n=g.subQuest
 const name=s=>s?.name||''
 const line=(...a)=>lines.push(a.filter(Boolean).join(' · '))
 if(n!=null){
  const target=[5,13].includes(n)?g.marked:[10,14,15].includes(n)?g.hero:n===3?g.cmd?.[0]?.ship||g.hero:null
  line(n===17?'Hit and run · win by turn '+g.deadline:objectives[n],name(target))
 }
 if(g.quest4)line(quests[g.quest4],name(g.specialShip),duties[g.quest4])
 for(const p of g.ordos424||[])line(p.ord,p.n===17?'Hit and run · win by turn '+p.deadline:objectives[p.n],name(p.hero))
 if(!lines.length&&g.brief)line(g.brief.trim())
 if(sideTask)line(sideTask())
 return lines.filter(Boolean).join('\n\n')
}
