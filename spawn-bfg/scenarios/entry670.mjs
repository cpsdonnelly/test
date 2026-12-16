// Resolve parent plates and explicit choices before dispatch. No new defaults for absent maps.
export function entry670(r,o){
 const [w,h]=o.table??(o.alternate?r.alternateTable:r.table),edges={left:[0,0,1,h],right:[w-1,0,1,h],top:[0,0,w,1],bottom:[0,h-1,w,1]}
 if(o.layout)return o.layout
 if(o.edges){return ['a','b'].flatMap(side=>o.edges[side].map(edge=>{if(!edges[edge])throw Error('entry edge');return side+' '+edges[edge].join(' ')+' Entry'}))}
 if(o.alternate&&r.alternateMap)return r.alternateMap
 return r.map
}
export function procedure670(sheet,o){
 if(sheet===209)return ({1:'escalation',2:'assault',4:'assault'})[o.idea]??o.parent
 if(sheet===128)return o.parent
 return null
}
