// Campaign frames are between battles and have no standalone victory rolls.
export function chain651(deck,order){
 const bySheet=new Map([...deck.ids.values()].map(r=>[r.sheet,r]));const history=[]
 function current(){const sheet=order[history.length];return sheet==null?null:bySheet.get(sheet)}
 function finish(result,observations={}){
  const r=current();if(!r||!result||!result.winner)throw Error('need adjudicated leg')
  const effect=deck.start(r.id).model.campaign?.(result.winner,observations)
  history.push({sheet:r.sheet,winner:result.winner,units:structuredClone(result.units??[]),effect});return current()
 }
 return {current,finish,history:()=>structuredClone(history)}
}
export const order651={antioc:[118,119,120,121],elaysion:[123,126,128],belis:[124,125,127,129],cerberus:[131,132,133,134],starblade:[168,169,170,171,173,174,175,176,172],corribra:[179,178,180,160,182]}
