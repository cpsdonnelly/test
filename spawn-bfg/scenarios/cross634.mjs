// Linked scenario frames: keep a source variant's roster, use only the described parent rules.
export const parent634={123:118,126:30,128:'clash',160:'clash',178:'bait',179:'blockade',180:'clash',182:'fleet'}
export function linked634(record,records){
 const base=parent634[record.sheet];if(!base)return record
 if(typeof base==='string')return {...record,base,blocked:undefined,requiresBase:true}
 const source=records.find(r=>r.sheet===base);if(!source)throw Error('parent missing')
 return {...source,...record,base,blocked:source.blocked,turns:source.turns,map:source.map,illustrationOnly:source.illustrationOnly,sourceRules:{...source.sourceRules,Forces:record.sourceRules.Forces,'Campaign source':record.text},inherited:source.sheet}
}
