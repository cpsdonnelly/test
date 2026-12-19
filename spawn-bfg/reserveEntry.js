import {trapRules as rule,edgeAdvance} from './rules.js'

/* Optional short-edge reserves. The decision is per force, the edge per
   squadron. A blocked group keeps its reserve flag for a later attempt. */
export async function bringReserves(g,team,api){
 const {isAI,alive,distCm,reserves,ask,aiPlace,say,sleep,play,winName}=api
 const waiting=reserves(team)
 if(!waiting.length)return
 const advance=edgeAdvance(g.turn)
 if(isAI(team)){
  const friends=g.ships.filter(s=>s.team===team&&alive(s))
  if(g.turn<rule.commitTurn&&friends.length&&!g.ships.some(e=>e.team!==team&&alive(e)&&
   friends.some(s=>distCm(e,s)<rule.threatCm)))return
 }else{
  const body='bring them in now? they arrive on the short edge ahead,\n'
  const prompt=advance?body+`or up to ${advance}cm along either long edge`:
   `bring them in now? they arrive on the short edge ahead\n(wait a turn and they may come ${rule.advanceCm}cm further along the long edges)`
  if(!await ask({title:`Reinforcements: ${waiting.map(u=>u.name).join(', ')}`,
   body:prompt,yes:'BRING THEM IN',no:'NOT YET'}))return
 }
 g.reinf={turn:g.turn}
 for(const u of reserves(team).sort((a,b)=>b.pts-a.pts)){
  g.reinf.edge=null
  if(advance&&!isAI(team)){
   const limit=Math.min(rule.promptLimitCm,advance)
   const choice=await ask({title:u.name+' · entry',
    body:`Short edge ahead or up to ${limit}cm along a long edge. Blocked units wait a turn.`,
    yes:'AHEAD',no:'NORTH',alt:'SOUTH'})
   g.reinf.edge=choice==='alt'?2:choice?0:1
  }
  if(aiPlace([u],team)===false){
   say(u.name+' · edge blocked','Still in reserve');await sleep(.6);continue
  }
  u.reserve=false;await sleep(.5)
 }
 g.reinf=null
 const left=reserves(team).length
 say(`${winName(team)} reinforcements`,left?left+' still in reserve':'the trap is sprung')
 play('warp',.6,1);await sleep(.8)
}
