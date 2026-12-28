/* Project Distant Darkness: the two battles around Ly'tan, and the swarm that regrows in Ever Dream.
   Distances are table metres (1 = 10 cm) from the centre of a 180 by 120 cm table. */
const right=-Math.PI/2,left=Math.PI/2
export const lytan={
 bait:{x:-3,z:0},          // Revival p27 map: 60 cm in from the Eldar's edge, facing away from it
 corsairs:-8.7,            // the Eldar entry zone is that short edge
 stand:{x:0,z:0},          // Chapter I p41: the middle of the table, facing a short edge
 ring:[2.3,3.7],           // the Empire fleet lies 20 to 40 cm from Ly'tan; the margin keeps whole squadrons inside
 wing:.55,step:.42,regrowFrom:2,brood:3
}
/* A leader with an escort on either side. */
export const escortedBy=(x,z,n)=>[{x,z:z-lytan.wing},{x,z:z+lytan.wing}].slice(0,n)
/* n units in line across an edge, centred, each given its squadron's width. */
export function rankOf(sizes,gap=.6){
 const width=n=>(n-1)*lytan.step+gap,total=sizes.reduce((v,n)=>v+width(n),0)
 let z=-total/2
 return sizes.map(n=>{const at=z+width(n)/2;z+=width(n);return at})
}
/* One place in the ring for each unit, spread round it, each with a heading of its own. */
export const ringOf=(count,random)=>{
 const start=random()*Math.PI*2,[near,far]=lytan.ring
 return Array.from({length:count},(_,i)=>{
  const a=start+(i+random()*.4)*Math.PI*2/count,r=near+random()*(far-near)
  return {x:r*Math.sin(a),z:r*Math.cos(a),yaw:random()*Math.PI*2}
 })
}
const waiting=s=>!!s.unit?.reserve&&!s.dead
const lost=s=>s.dead||s.disengaged||s.off&&!waiting(s)&&!s.escaped
/* Bait: the Tau need Ly'tan and Sheva's alive, the Eldar need every Tau ship destroyed. Anything between is a draw. */
export function baitWinner(ships,atk){
 const tau=ships.filter(s=>s.team===atk)
 if(tau.every(s=>s.dead))return 1-atk
 return tau.some(s=>s.mustLive&&lost(s))?null:atk
}
/* Stand: killing Ly'tan wins it for the Empire. The heroes need Ly'tan safe and all five of their own. */
export function standWinner(ships,atk){
 if(ships.some(s=>s.lytan&&s.dead))return 1-atk
 return ships.some(s=>s.team===atk&&s.mustLive&&s.dead)?null:atk
}
export const standOver=ships=>ships.some(s=>s.lytan&&(s.dead||s.off))
export function lytanLine(ships,atk){
 return ships.filter(s=>s.team===atk&&s.mustLive).map(s=>s.name+(s.dead?' destroyed':lost(s)?' left the table':' safe')).join(' · ')
}
/* Ever Dream: each destroyed creature returns once. Big ones at once, escorts of any sort in threes. */
export function regrowth(ships,team){
 const due=ships.filter(s=>s.team===team&&s.dead&&!s.regrown),small=due.filter(s=>s.escort)
 const broods=Array.from({length:Math.floor(small.length/lytan.brood)},(_,i)=>small.slice(i*lytan.brood,(i+1)*lytan.brood))
 return [...due.filter(s=>!s.escort).map(s=>[s]),...broods]
}
/* The four edge centres, then places either side when something is in the way. */
export function broodSpots(edge,n,w,h){
 const inset=.35,side=edge<2,sign=edge%2?1:-1,yaw=side?(sign<0?right:left):sign<0?Math.PI:0
 return [0,.8,-.8,1.6,-1.6,2.4,-2.4].map(shift=>({yaw,spots:Array.from({length:n},(_,i)=>{
  const along=shift+(i-(n-1)/2)*lytan.step
  return side?{x:sign*(w-inset),z:along}:{x:along,z:sign*(h-inset)}
 })}))
}
const kept=['ld','crew80','maxHp','shields','armor','armorFront','armorRear','turrets','speed','turn','claws5','tendrils5','thoraxFeed467','brood1387','title','skin79','pts','syn']
/* The same profile, whole again. */
export const profileOf=old=>({
 ...Object.fromEntries(kept.filter(k=>old[k]!==undefined).map(k=>[k,old[k]])),ups:[...old.ups??[]],hp:old.maxHp,
 weapons:old.weapons.map(w=>({...w,...w.decks45?{decks45:{...w.decks45}}:{},...'loaded' in w?{loaded:true}:{},fired:false}))
})
