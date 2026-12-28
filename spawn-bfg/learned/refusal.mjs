// Why a saved game can't teach the standard network, or '' when it can. The same tests as export.mjs, as one word for the pool's index.
import {forTraining} from './packing.mjs'
import {ONLY,RULES_EPOCH} from './rules-epoch.mjs'
import {pairedBudget,staleDraft} from './pairedBudget.mjs'
import * as F from './features.mjs'
export function refusal(r){
 if(!r.snaps?.length)return 'empty'
 if(!forTraining(r)||/^control(?:922|2m4545)\//.test(r.key)||r.key.startsWith('goalcheck/'))return 'test game'
 if((r.ruleset||[]).some(k=>k.startsWith('a:')&&k!=='a:std'||k.startsWith('b:')&&!['b:cur','b:xr'].includes(k)))return 'other rules set'
 if(r.v<2||r.rules>=27&&(r.bench!==575||Object.values(r.fleet).some(s=>s.weapons.some(w=>!Array.isArray(w.tr))))||
  r.snaps.some(s=>s.salvos.some(v=>!('fids' in v))||s.waves.some(w=>!('saves' in w))||(s.mines||[]).some(m=>!('flags' in m))||r.rules>=27&&!Array.isArray(s.mines)))return 'old format'
 if(staleDraft(r)||!pairedBudget(r))return 'over budget'
 if(F.soloDrill(r.scen)||F.heldTrial(r.scen)||F.SUBST_SCENS.has(r.scen)||!F.SCENARIOS.includes(r.scen))return 'mission not used'
 if(r.minds?.length!==2||!r.minds.every(m=>F.MINDS.includes(m)||r.gen&&m==='search'))return 'unknown player'
 if(!(r.rules<=RULES_EPOCH))return 'newer rules'
 for(let n=r.rules+1;n<=RULES_EPOCH;n++){const hit=ONLY[n];if(!hit||(typeof hit==='function'?hit(r):hit.includes(r.scen)))return 'rules '+n}
 return ''
}
