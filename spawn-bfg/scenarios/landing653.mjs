// Master Node. Each unit is credited once, after a whole feeding turn.
export function landing653(total){
 if(!(total>0))throw Error('starting tyranid material')
 const fed=new Map,slots=new Map
 return {drop(count,die){if(!Number.isInteger(count)||count<2||!Number.isInteger(die)||die<1||die>6)throw Error('landing');return die+count-2>=4},
 feed(turn,id,cost,full){if(!full||fed.has(id)||!(cost>0)||(slots.get(turn)||0)>=3)return false;fed.set(id,cost);slots.set(turn,(slots.get(turn)||0)+1);return true},fraction(){return [...fed.values()].reduce((v,p)=>v+p,0)/total}}
}
