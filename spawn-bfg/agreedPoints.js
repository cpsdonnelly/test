import {packLimit,packCodesAdvanced} from './advancedPack.js'
const packCodes='10021 10025 10029 10061 10102 10103 10141 10146 10171 10256 50051 70011 70016 90041 90046 90056 90101 90105 90113'.split(' ')
const fanEqual='10001 10002 10053 10093 10131 10202 10246 10261 10416 30011 30116 40202 50036 50041 50046 50406 60011 60026 60106 60206 60503 70141 70211 80106 80201 90001 90011 90021 90402 90406'.split(' ')
const ratios={"40008": [1.5, 1], "50202": [0.75, 1], "60502": [1, 1.5], "90411": [1, 1.25], "80121": [1, 4]}
// XR chapter 14, Forces. Presets are UI shortcuts, not printed limits.
const equal='fleet engage assault surprise136 purge strike escalation iyanden domination storm convoy clashline rescue'.split(' ')
const half=['daemon131','raid','blockade','ambush','rear']
function presets(k){
 const code=k?.slice(3)
 if(k?.startsWith('fan')){
  if(code==='30006')return [750,1000]
  if(code==='90169')return [750]
  if(code==='90016')return [750,1000]
  if(code==='70106'||code==='50026')return [500,750,1000,1250,1500]
  if(code==='90006')return [500,750,1000,1250,1500]
  if(packCodesAdvanced.includes(code))return [packLimit]
  if(packCodes.includes(code))return [1250,1500]
  if(code==='90165')return [1000,1250,750]
  if(code==='10131')return [1000,1250,1500,500,750]
  if(code==='70141')return [1000,1250,1500,1750,2000,750]
  if(code==='80201')return [1500,1000,1250,1750,2000]
  if(code==='80121')return [500,250,375]
  if(fanEqual.includes(code)||ratios[code])return [1000,1250,1500,1750,2000,500,750]
 }
 if(k==='chance')return [1000,750,800,850,900,950]
 if(equal.includes(k)||half.includes(k)||['alien135','breaker','spaceport'].includes(k))return [1000,1250,1500,1750,2000,500,750]
 return []
}
export function allowanceFor(k,base,attack){
 if(k==='fan50036'&&!attack)return base-30*Math.ceil(base/100)
 if((k==='fan70106'||k==='fan50026')&&!attack)return Math.floor(base/2)
 if(k==='fan30006'&&attack)return Math.min(750,base)
 if(k?.startsWith('fan')&&ratios[k.slice(3)])return Math.floor(base*ratios[k.slice(3)][attack?0:1])
 if(k==='daemon131'&&!attack)return base-100
 if((half.includes(k)||k==='fan90006')&&attack)return Math.floor(base/2)
 if(k==='chance'&&attack)return base+250
 if(!attack&&k==='alien135')return Math.floor(base*.75)
 if(!attack&&k==='spaceport')return base-150
 if(!attack&&k==='breaker')return base-30*Math.ceil(base/200)
 return base
}

// Preserve the existing scenario bounds, not the old shortcut spacing.
export function budgets(k){
 const a=presets(k)
 if(!a.length || packCodes.includes(k.slice(3)))return a
 const list=[...a],hi=Math.max(...a)
 for(let n=Math.min(...a);n<=hi;n+=50)if(!list.includes(n))list.push(n)
 return list
}
export function shiftPoints(caps,n,delta){
 const goal=Math.max(Math.min(...caps),Math.min(Math.max(...caps),n+delta))
 if(caps.includes(goal))return goal
 return delta>0?Math.min(...caps.filter(x=>x>goal)):Math.max(...caps.filter(x=>x<goal))
}

/* The base size a sheet starts from when its limits are worked out rather than printed. */
export function deploymentBudget22(key){return {fan90006:1000,fan50036:1000,fan50026:1000,fan70106:1000,fan80201:1500,fan80121:500}[key]}
