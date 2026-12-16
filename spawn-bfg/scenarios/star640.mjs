// Starblade chapters follow printed numbers, not sorted sheet numbers.
const legs=[168,169,170,171,173,174,175,176,172]
export function star640(){
 let cursor=0,damage=[]
 return {next(){return {sheet:legs[cursor],carry:cursor===1?structuredClone(damage):[],initialLosses:cursor===1?{Cerysheal:2,Destiny:3,Chagranathar:2,'The Locust Torch':1}:{}}},
 finish(sheet,ships){if(!legs[cursor]||sheet!==legs[cursor])throw Error('chapter');if(!cursor)damage=ships.filter(s=>s.akaeris).map(s=>({id:s.id,hp:s.hp,crit:structuredClone(s.crit)}));cursor++}}
}
export function drift640(objects,escape,rolls){
 if(!['left','right'].includes(escape)||rolls.length!==2||!rolls.every(d=>[1,2,3].includes(d)))throw Error('edge or dice')
 const moved=objects.map(s=>{const x=s.x+(escape==='left'?20:-20);return {...s,x,off:x<0||x>180}})
 return {returning:moved.filter(s=>s.off&&s.kind==='ordnance').map(s=>s.carrier),moved:moved.filter(s=>!(s.off&&['field','ordnance'].includes(s.kind))),fields:rolls.map(d=>d-1),edge:escape,depth:20}
}
export function rescue640(){let found=false;const used=new Set();return {boat(id,d6){if(used.has(id)||!Number.isInteger(d6)||d6<1||d6>6)throw Error('boat or die');used.add(id);found||=d6>=4;return found},exit(){return found?'eldar':null}}}
