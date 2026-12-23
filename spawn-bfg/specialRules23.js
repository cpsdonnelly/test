import {profiles,topics,extracts} from './specialText23.js'
// Read-only Companion excerpts. A named Battle Barge isn't its Navy namesake.
function profile(s){
 const k=s.cls, group=({mechanicus:'forge_',marines:'marine_',inquisition:'inq_'})[s.faction]
 return (group&&profiles[group+k])||profiles[k]
}
const rare='Anointed Munitions · D3 at game start\n1   Seeking torpedoes\n2   Melta torpedoes\n3   Vortex torpedoes\nUsable only once per game.'
const set=['sb','barrage','guided','seeking','melta','vortex']
export function rules23(s,store='',yard=false){
 const data=profile(s),k=s.cls,has=a=>s.ups?.includes(a),out=[]
 const put=line=>{if(line)out.push(line)}
 const topic=id=>{for(const part of topics[id]||[])put(extracts[part])}
 if(data){
  const [book,note,entries]=data
  if(k==='shroud'){
   if(!s.warShell&&!has('warShell'))topic('veil')
   if(!s.noPylons&&!['warShell','khopesh','cartouche'].some(has))topic('pylons')
  }
  if(s.ghost53||has('ghost53'))topic('ghost');else put(note)
  if(has('veilHull'))topic('veil')
  if(k==='rtcutter')for(const key of ['pth492','fra492','nek492'])if(has(key))put(profiles[key][1])
  if(store==='rare')put(rare)
  if(store==='refit'||store==='loot'||store==='doubleLoot')put('D6 · 1 Short burn / 2 Barrage / 3 Guided / 4 Seeking / 5 Melta / 6 Vortex')
  for(const item of entries)put(extracts[item])
  if(book===3&&!['firestorm','sword','falchion','cobra'].includes(k)){
   topic('marine');if(!s.escort&&k!=='cloister304')topic('space')
  }
  if(book===8&&k!=='tormentor290'){topic('kabal');topic('dark')}
  if(book===9&&k!=='haven292')topic('sails')
  if(book===10&&k!=='tomb1160'&&k!=='pylon')topic('necron')
 }
 if(store==='rare'||store==='refit'||store==='loot'||store==='doubleLoot'){
  for(const type of set.slice(store==='rare'?3:0))topic(type)
 }else if(set.includes(store))topic(store)
 if(!out.length)return ''
 const source='XR Companion'+(data?.[0]===9?' · Eldar MMS':'')
 return (yard?'':'\n\nSPECIAL RULES  ·  '+source+'\n')+out.join('\n\n')+(yard?'\n\n'+source:'')
}
export function rulesLabel23(s,reading){
 if(reading)return '‹   Armament'
 const sensors=profile(s)?.[1]?.includes('Sensors +1 Ld')
 return 'Special rules'+(sensors?'   ·   Sensors +1 Ld':'')+'   ›'
}
