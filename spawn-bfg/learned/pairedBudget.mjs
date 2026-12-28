import {PINNED_SCENARIOS as SCENARIOS} from './features.mjs'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
// The unpatched epoch-210 writer saved the played chapter but charged
// the initial draw. Only reconstruct this exact run's schedule. Never
// reconstruct monetary values, or feed selection metadata to the network.
const pinned='ca1d8585885fb8a1a2824b86d639a2265340360fa10272096d31cbafb5f97cef'
const sameOrder=createHash('sha256').update(SCENARIOS.join(',')).digest('hex')===pinned
export function frozenSelection(rec){
 if(rec.rules!==210||rec.code!=='fafde603f62f'||!/^sharp2m4545-\d+\//.test(rec.key))return null
 if(!sameOrder)throw Error('need pinned Sharp 210 scenario order')
 let n=2166136261
 for(const c of 'scen/'+rec.key)n=Math.imul(n^c.charCodeAt(0),16777619)
 return SCENARIOS[Math.floor(((Math.imul(n,1664525)+1013904223)>>>0)/4294967296*SCENARIOS.length)]
}
export function handoff(rec){
 const selected=frozenSelection(rec)
 return selected!==null&&selected!==rec.scen
}
// Corrections are scoped to the full original recording, including both
// the candidate version and every position. Never change the raw input.
let repairs
export const receiptKey=r=>createHash('sha256').update(JSON.stringify(r)).digest('hex')
function receipt(rec){
 if(!handoff(rec))return null
 repairs??=JSON.parse(readFileSync(new URL('./chapterReceipts.json',import.meta.url),'utf8'))
 const fix=repairs[receiptKey(rec)]
 if(!fix)return null
 if(fix.key!==rec.key||fix.side!==rec.side||fix.weights!==rec.weights||fix.selected!==frozenSelection(rec)||fix.played!==rec.scen||
    ![0,1].every(i=>fix.draft[i]===rec.muster[i]&&fix.lists[i]===rec.lists[i]&&fix.caps[i]===rec.caps[i])||!withinLimits({...rec,muster:fix.muster}))throw Error('invalid chapter receipt '+rec.key)
 return fix
}
export function staleDraft(rec){return handoff(rec)&&!receipt(rec)}
export function correctedBudget(rec){
 const fix=receipt(rec)
 return fix?{...rec,selected:fix.selected,chapterLists:[...fix.lists],muster:[...fix.muster]}:rec
}
// Pre-launch points, not the deployed fleet value. Missing or inconsistent
// amounts are never repaired using a later snapshot.
export function pairedBudget(rec){
 return !staleDraft(rec)&&withinLimits(correctedBudget(rec))
}
export function withinLimits(rec){
 return rec.rules<27||[0,1].every(i=>{
  const points=rec.muster?.[i],limit=rec.caps?.[i]
  return Number.isFinite(points)&&Number.isFinite(limit)&&points<=limit&&(points>0||points===0&&(limit===0||rec.scen==='pelu'&&i===0)) // a cap of 0: that side has no fleet to buy
 })
}
