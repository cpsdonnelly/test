// Imperial system claims follow actual supplied sector links. Never invent distances on a campaign map.
export function sector671(nodes,links,home,base){
 const ids=new Set(nodes.map(n=>n.id)),owned=new Set([home]);if(!ids.has(base)||!ids.has(home)||home===base||links.some(([a,b])=>!ids.has(a)||!ids.has(b)))throw Error('sector')
 let found=false,renown=0
 const adjacent=id=>links.some(([a,b])=>a===id&&owned.has(b)||b===id&&owned.has(a))
 return {claim(id){if(owned.has(id)||!adjacent(id))throw Error('not linked');owned.add(id)},locate(id){if(id===base)found=true;return found},view(){return {nodes:nodes.map(({id,x,y})=>({id,x,y,imperial:owned.has(id),revealed:found&&id===base})),links,attackable:found&&owned.has(base),initiative:found?0:1}},after(bonus,baseDestroyed,fleetGone){renown+=1+bonus;return baseDestroyed||fleetGone?'imperial':renown>50?'pirate':null}}
}
// Magazine 1, pp.30–31. Sector positions and successful discovery come from the players.
export function pirates676(nodes,links,home,base){
 const s=sector671(nodes,links,home,base);let claimed=false,raid=false,previous=false,finished=false,fame=0
 const die=d=>Number.isInteger(d)&&d>0&&d<=6
 function requireOpen(){if(finished)throw Error('campaign over')}
 function claim(id){requireOpen();if(claimed||raid)throw Error('one claim before battle');s.claim(id);claimed=true}
 function attack({wonInitiative,scenario,points,defenceRoll,extras=[]}){
  requireOpen();if(!s.view().attackable||raid||previous&&!wonInitiative)throw Error('base unavailable')
  if(!['assault','exterminatus'].includes(scenario)||!die(defenceRoll)||!(points>0))throw Error('base defence setup')
  const extra=extras.reduce((a,b)=>a+b,0);if(extras.some(v=>!Number.isFinite(v)||v<=0||v>150)||extra>points*.1)throw Error('extra defences')
  previous=raid=true;return {free:10*defenceRoll*Math.ceil(points/500)*(fame>=40?3:fame>=25?2:1),extra}
 }
 function after({bonus=0,destroyed=false,piratesGone=false,imperialsGone=false,concede}={}){
  requireOpen();if(destroyed&&!raid||!Number.isFinite(bonus))throw Error('aftermath')
  fame+=1+bonus;const winner=s.after(bonus,destroyed,piratesGone);claimed=raid=false
  finished=!!(winner||imperialsGone||concede);return {fame,finished,winner,decision:finished&&!winner?'campaign ended without printed victory':null}
 }
 return {claim,attack,after,locate:s.locate,view:()=>({...s.view(),fame,finished,claimed,raid})}
}
