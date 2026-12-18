import {gork675} from "./gork675.mjs"
// A campaign supplies the result of the last encounter, never a historical outcome.
import {corribra629,belis629,elaysion632,renown632,antioc630} from './campaign623.mjs'
import {star640} from './star640.mjs'
import {order651} from './next651.mjs'
export function campaign659(deck,name){
 if(name==="gork")return gork675()
 const order=order651[name],bySheet=new Map([...deck.ids.values()].map(r=>[r.sheet,r])),past=[]
 if(!order)throw Error('unknown campaign')
 const cor=corribra629(),star=star640(),appeals={imperial:belis629('imperial'),chaos:belis629('chaos')}
 function next(){const sheet=order[past.length];if(!sheet)return null;const r=bySheet.get(sheet),prior=past.at(-1)
 return {sheet,id:r.id,prior:prior?.effect,match:deck.start(r.id),setup:name==='corribra'?cor.next():name==='starblade'?star.next():name==='elaysion'?elaysion632(sheet):name==='belis'?appeals:null}}
 function finish(sheet,winner,facts={}){const current=next();if(!current||sheet!==current.sheet||!winner)throw Error('unresolved or out of order')
 let effect=current.match.model.campaign?.(winner,facts)
 if(name==='corribra')effect=cor.finish(sheet,winner)
 if(name==='starblade'){star.finish(sheet,facts.ships||[]);effect=star.next()}
 if(sheet===118||sheet===123)effect=renown632(facts)
 if([120,121,129].includes(sheet))effect=antioc630(sheet,facts)
 past.push({sheet,winner,effect});return next()}
 return {next,finish,history:()=>structuredClone(past)}
}
