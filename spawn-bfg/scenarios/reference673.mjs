import {references659} from './parents659.mjs'
import {records626} from './records626.mjs'
import {writeFileSync} from 'node:fs'
const deck=records626(),index=[]
for(const r of deck.ids.values()){
 const cards=references659(deck,r);const linked=[]
 for(const [j,c] of cards.entries()){
  if(!c.grid)continue
  const file=`${String(r.sheet).padStart(3,'0')}${c.base?'-'+c.base:'-'+j}.svg`
  if(!r.map.length)writeFileSync('atlas/review633/'+file,c.grid)
  linked.push(r.map.length?String(r.sheet).padStart(3,'0')+'.svg':file)
 }
 index.push({sheet:r.sheet,links:linked,requires:r.mapReference||null})
}
writeFileSync('atlas/review633/parents.json',JSON.stringify(index.sort((a,b)=>a.sheet-b.sheet),null,1))
