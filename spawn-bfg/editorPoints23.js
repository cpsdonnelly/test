import {budgets,shiftPoints} from './agreedPoints.js'
const caps=budgets('fleet')
export function target23(b){return caps.includes(b?.editorCap23)?b.editorCap23:1000}
export function pointRow23(b,holder,draw){
 const cap=target23(b),step=holder.editorStep23||100
 const labels=['−',`Limit · ${cap}`, '+',`Step · ${step}`]
 const spans=[0,.17,.61,.78,1]
 for(let i=0;i<4;i++){
  const next=shiftPoints(caps,cap,i===0?-step:step)
  const active=i===3||i!==1&&next!==cap
  if(draw(i,labels[i],spans[i],spans[i+1]-spans[i],active)&&active){
   if(i===3)holder.editorStep23=step===100?500:step===500?50:100
   else b.editorCap23=next
   return true
  }
 }
 return false
}
