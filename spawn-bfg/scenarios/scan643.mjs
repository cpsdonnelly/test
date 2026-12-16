// Reconnaissance Run: keep observations separate until recovered or reported.
export function scan643(){
 const observations=new Map(),identified=new Map(),sent=new Set()
 function scan(source,target,cm){if(cm>(target.alert?45:30))return false;if(!observations.has(source))observations.set(source,new Map());observations.get(source).set(target.id,target.points);return true}
 function report(source){const list=observations.get(source);if(!list)return;for(const [id,v] of list)identified.set(id,v);sent.add(source)}
 return {scan,report,lost:source=>observations.delete(source),withdrawalModifier:source=>observations.has(source)||sent.has(source)?-1:0,score(){return {count:identified.size,vp:[...identified.values()].reduce((a,b)=>a+b/4,0)}}}
}
