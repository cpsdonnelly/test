/* Patrol War, Tactica Voidis printed p.91. A main wing of 40 to 60 per cent and two reserve wings.
   Pure helpers: the battle passes units in and places what comes back. */
export const wingShare={least:.4,most:.6}
/* A corner outside the printed diamond, as steps inside its slope. Corners: 0 top left, 1 top right,
   2 bottom left, 3 bottom right. Every step is wholly legal, so no extra placement test is needed. */
const steps=[[7.5,1],[6,2],[4.5,3],[3,4],[1.5,5]]
export function cornerSteps(corner,w,h){
 const sx=corner%2?1:-1,sz=corner>1?1:-1
 return steps.map(([x,z])=>{
  const a=x*w/9*sx,b=w*sx,c=z*h/6*sz,d=h*sz
  return {x0:Math.min(a,b),x1:Math.max(a,b),z0:Math.min(c,d),z1:Math.max(c,d),yaw:Math.atan2(sx,sz),div:0}
 })
}
export const opposite=corner=>3-corner
const sum=list=>list.reduce((n,u)=>n+u.pts,0)
export function wingIssue(wings,flag){
 const total=sum(wings.flat()),main=sum(wings[0])
 if(flag&&!wings[0].includes(flag))return 'The commander sails with the main division'
 if(main<total*wingShare.least||main>total*wingShare.most)return 'Main division · '+Math.round(100*main/total)+'% · needs 40% to 60%'
 return ''
}
/* Nearest legal split to half the fleet; if squadron sizes allow none, the nearest to half. */
export function splitWings(units,flag){
 const total=sum(units),free=units.filter(u=>u!==flag)
 let best=null,gap=Infinity
 const count=1<<Math.min(free.length,14)
 for(let bits=0;bits<count;bits++){
  const main=(flag?[flag]:[]).concat(free.filter((u,i)=>bits>>i&1))
  if(!main.length||units.length-main.length<Math.min(2,units.length-1))continue
  const off=Math.abs(sum(main)-total/2)
  if(off<gap){gap=off;best=main}
 }
 best??=units.slice(0,1)
 const wings=[best,[],[]]
 for(const u of units.filter(u=>!best.includes(u)).sort((a,b)=>b.pts-a.pts))wings[sum(wings[1])<=sum(wings[2])?1:2].push(u)
 return wings
}
