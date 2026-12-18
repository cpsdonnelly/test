// Reference overlays with no separate map. Display the parent, never a fictional campaign sector.
import {charter526} from '../charter526.js'
import {svg} from '../atlas/draw.mjs'
export function base672(r){
 const ids={36:['blockade','surprise136','raid','convoy','assault'],64:['assault'],128:['clash'],209:['raid','assault','surprise136']}[r.sheet];if(!ids)return null
 return ids.map(base=>{const draw=charter526[base]?.map||({assault:['a 0 0 15 120 Assault','r 30 30 120 60 Patrol'],convoy:['a 0 15 180 30 Raider','b 0 90 180 30 Convoy'],clash:['a 1 89 178 30 A','b 1 1 178 30 B'],surprise136:null}[base]);return {base,abstract:true,caption:'Parent reference, not an independent deployment. Confirm setup before rehearsal.',grid:draw?svg({sheet:r.sheet,frame:[180,120],drawing:draw},base+' · reference only',[]):null}})
}
