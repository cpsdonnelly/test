// Missing stand-alone deployments: call the actual parent instead of inventing rectangle zones.
export const use662={64:'assault',117:'escalation',118:'surprise136',123:'surprise136',131:'blockade',135:'engage',160:'clash',178:'bait',179:'blockade',180:'clash',182:'fleet'}
export function parent662(r,options){
 const key=use662[r.sheet];if(!key)return null
 return {key,first:options.first,lists:options.lists,adjustment:r.sourceRules,historyOnly:true}
}
export function pirate663(roll,raiders,convoy){if(!Number.isInteger(roll)||roll<1||roll>6)throw Error('D6');return [null,'blockade','surprise136',raiders,convoy,convoy,'assault'][roll]??null}
export function deadline663(turn,losses){const hits=losses.filter(t=>t<=turn);if(hits.length>=3||hits.includes(turn))return false;const start=hits.length?Math.max(...hits)+1:1;return (turn-start)%(hits.length+1)===0}
