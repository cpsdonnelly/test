// XR 01:104,03:142–144,08:189,09:292,15:118–120,330–337. Pure rules only.
export const assetTypes267=['Ramilies','Fortress-monastery','Tormentor Spire','Haven Spire']
export function acquire267(kind,renown,method,history,roll){
 if(!assetTypes267.includes(kind))return false
 const spire=assetTypes267.indexOf(kind)>=2
 if(method==='start')return spire&&!history.started&&!history.earned
 if(renown<11)return false
 if(method==='Forge'||method==='Hive')return !spire
 if(method!=='appeal'||spire&&history.earned>=2)return false
 return roll()>=5
}
export function income267(renown){return [3,3,4,5,6,12][[6,11,21,31,51].filter(t=>renown>=t).length]}
export function locate267(enemyRenown,ownerRenown,known,blocked,roll){const found=known||enemyRenown>=21&&10*roll()<ownerRenown;return {found,canAttack:found&&!blocked}}
export function relocate267(kind,known,roll){if(!known||!assetTypes267.includes(kind))return null;return roll()===1?'lost':'hidden'}
export function early267(kind,withdrawn,roll){return !!withdrawn&&assetTypes267.slice(0,2).includes(kind)&&roll()>=4}
// XR15:118–120. A discovery remains on the register even when a third party blocks this battle.
export function findBase277(war,id,attacker,renown,turn,controller,roll){
 const a=war.outposts?.[id];if(!a||a.lost||a.owner===attacker||renown<21)return null
 if(a.lastSearch===turn)return a.decision
 const blocked=controller!=null&&controller!==a.owner&&controller!==attacker
 const check=locate267(renown,a.renown,a.known,blocked,roll)
 a.known=check.found;a.lastSearch=turn
 return a.decision=check.canAttack?['assault','purge']:[]
}
export function orderBase277(war,id,turn,scen){const a=war.outposts?.[id];if(!a||a.lost||a.lastSearch!==turn||!a.decision?.includes(scen)||war.siege277)return false
 war.siege277={id,turn,scen};return true}
export function endBase277(war,turn,scen,won){const b=war.siege277;if(!b||b.turn!==turn||b.scen!==scen)return false
 const a=war.outposts[b.id];delete war.siege277;a.decision=[];if(won)a.lost=true;else a.canMove=true;return true}
export function moveBase277(war,id,system,roll){const a=war.outposts?.[id];if(!a?.canMove||a.lost||a.system===system)return null
 const r=relocate267(a.kind,a.known,roll);if(!r)return null;a.canMove=false;if(r==='lost')a.lost=true;else{a.known=false;a.system=system}return r}
