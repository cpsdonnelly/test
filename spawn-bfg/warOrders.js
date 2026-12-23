// XR Companion ch.15 campaign sequences; ch.14 campaign variants determine attackers.
const wars={
 gothic:{main:['gothic','incursion'],raiders:{eldar:'corsair',ork:'greentide'},steps:[]},
 armageddon:{main:['armageddon','greentide'],raiders:{},steps:[
  ['gauntlet','The Gauntlet',1],
  ['parol132','Parol’s Bait',1],
  ['pelu','Defence of Pelucidar',1]
 ]},
 crusade:{main:['bastion','incursion'],raiders:{eldar:'corsair',dark:'kabal5'},steps:[
  ['chance','Chance Encounter',1],
  ['rear','Rearguard Attack',0],
  ['alien135','Alien Intervention',1],
  ['docks','Destroy the Docks',1],
  ['daemon131','Daemon Blockade',0],
  ['navigate','Navigate the Storm',1],
  ['mach','Macharia’s End',1]
 ]}
}
export function mainLists(warId){return [...(wars[warId]?.main||[])]}
export function warRaiders(warId){return {...wars[warId]?.raiders}}
export function orderBand(q){return q.raid&&!q.major?[500,750]:[750,1500]}
export function nextChapter(r){
 const w=wars[r?.warId],a=r?.war91
 if(!w?.steps||!a||a.verdict)return null
 const side=w.main.indexOf(r.listId)
 if(side<0||a.enemy!==w.main[1-side])return null
 const i=a.chapter??0
 if(!Number.isInteger(i)||i<0||i>=w.steps.length)return null
 const [key,name,attacker]=w.steps[i]
 return {key,name,atk:side===attacker?0:1}
}
export function completeChapter(r,key){
 const q=nextChapter({...r,war91:{...r.war91,verdict:null}})
 if(!q||q.key!==key)return false
 r.war91.chapter=(r.war91.chapter??0)+1
 return true
}
