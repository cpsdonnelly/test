export {sector671,pirates676} from './sector671.mjs'
export {campaign659} from './links659.mjs'
export {references659} from './parents659.mjs'
export {chain651,order651} from './next651.mjs'
import {supplement649} from './supplement649.mjs'
import {carry642} from './carry642.mjs'
import {settle641} from './resolve641.mjs'
export {star640,drift640,rescue640} from './star640.mjs'
import {linked634} from './cross634.mjs'
import {director631} from './director631.mjs'
export {kotol646,renown632,elaysion632,corribra629,belis629,antioc630} from './campaign623.mjs'
import {atlas628} from './atlas628.mjs'
// Full review deck. No installation into SCENS or the player scenario selector.
import {readdirSync,readFileSync} from 'node:fs'
import {rehearse625} from './rehearse625.mjs'
const dir=new URL('./data/',import.meta.url)
export function records626(){
 const ids=new Map(),codes=new Map(),families=new Map()
 for(const name of readdirSync(dir).filter(x=>x.endsWith('.json')).sort()){
  const r=JSON.parse(readFileSync(new URL(name,dir)))
  if(!r.reviewOnly||r.approved)continue
  const prefix=r.code.slice(0,3);ids.set(r.id,r);codes.set(r.code,r)
  if(!families.has(prefix))families.set(prefix,[]);families.get(prefix).push(r)
 }
 const plates=JSON.parse(readFileSync(new URL('../../audit/mapPairs993.json',dir)))
 return {families,ids,codes,atlas:r=>atlas628(r,plates),start(id){const r=ids.get(id)||codes.get(id);if(!r)throw Error('unknown draft');const linked=linked634(r,[...ids.values()]),session=rehearse625(linked);return {...session,supplement:supplement649(r.sheet),...carry642(r),settle:x=>settle641(r,session,x),...director631(linked,session)}}}
}
