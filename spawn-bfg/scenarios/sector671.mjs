// Imperial system claims follow actual supplied sector links. Never invent distances on a campaign map.
export function sector671(nodes,links,home,base){
 const ids=new Set(nodes.map(n=>n.id)),owned=new Set([home]);if(!ids.has(base)||!ids.has(home)||home===base||links.some(([a,b])=>!ids.has(a)||!ids.has(b)))throw Error('sector')
 let found=false,renown=0
 const adjacent=id=>links.some(([a,b])=>a===id&&owned.has(b)||b===id&&owned.has(a))
 return {claim(id){if(owned.has(id)||!adjacent(id))throw Error('not linked');owned.add(id)},locate(id){if(id===base)found=true;return found},view(){return {nodes:nodes.map(({id,x,y})=>({id,x,y,imperial:owned.has(id),revealed:found&&id===base})),links,attackable:found&&owned.has(base),initiative:found?0:1}},after(bonus,baseDestroyed,fleetGone){renown+=1+bonus;return baseDestroyed||fleetGone?'imperial':renown>50?'pirate':null}}
}
