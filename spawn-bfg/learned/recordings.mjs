import {receiptKey} from './pairedBudget.mjs'
// One inventory per run. Keep paired seats, policy perturbations and search arms.
export function inventory(){
 const seen=new Map()
 return r=>{
  const id=JSON.stringify([r.rules,r.code,r.key,r.side,r.weights,r.minds])
  const signature=receiptKey(r)
  if(!seen.has(id)){seen.set(id,signature);return true}
  if(seen.get(id)!==signature)throw Error('conflicting recording '+id)
  return false
 }
}
