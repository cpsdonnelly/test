/* Forcing the Mobeel Narrows, Warp Rift 5 pp.26-29 (PDF pp.27-30). Distances in table units (10cm). Places are
   measured off the printed map, whose 15cm Imperial band makes the table 120cm deep. */
export const mobeel={first:3,rolls:[7,14,20],clear:1,line:3,cruisers:['dominator','gothic'],top:10}
export const forts=[{name:'Fort Gaines',x:-3.4,z:-.64},{name:'Fort Morgan',x:3.1,z:.07}]
export const launcher={name:'Orbital Platform',x:-.1,z:-2.9}
export const mineSpots=[{x:-1.95,z:-.25},{x:-.15,z:-.05},{x:1.65,z:.05}]
export const mineSize={a:.85,b:.7}
/* Each field runs from its fort past the table edge, so nothing can go round behind. */
const fieldLen=3.6,fieldWide=1
export function rockWalls(base){
 return [[-.868,-.496],[.944,-.333]].map(([dx,dz],i)=>({x:forts[i].x+dx*(base+fieldLen-.05),z:forts[i].z+dz*(base+fieldLen-.05),a:fieldLen,b:fieldWide,rot:Math.atan2(dz,dx)}))
}
export const mobeelZone=(attacker,w,h)=>attacker?[{x0:-w,x1:w,z0:h-1.5,z1:h,yaw:0,div:0}]
 :[{x0:4.8,x1:8.3,z0:-6,z1:-2.7,yaw:Math.PI,div:0,ring:{x:6.55,z:-4.35,planet:0,band:1.75}}]
/* The page adds one to Leadership for the Lord and one for his Marine crew. */
export const lordLd=roll=>Math.min(mobeel.top,roll+2)
export const arrival=(roll,turn,waiting)=>turn>=mobeel.first?waiting.find(u=>u.due20===roll)??null:null
const gap=(px,pz,ax,az,bx,bz)=>{const dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz,t=l?Math.max(0,Math.min(1,((px-ax)*dx+(pz-az)*dz)/l)):0;return Math.hypot(px-ax-t*dx,pz-az-t*dz)}
const between=([a,b],[c,d])=>{const side=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);return side(a,b,c)*side(a,b,d)<0&&side(c,d,a)*side(c,d,b)<0}
/* Edge, three capital ships, far edge: it must pass between the forts with no Chaos vessel within 10cm. */
export function lineHeld(capitals,foes,h){
 const row=[...capitals].sort((a,b)=>b.z-a.z),mouth=forts.map(f=>[f.x,f.z])
 for(let i=0;i<row.length;i++)for(let j=i+1;j<row.length;j++)for(let k=j+1;k<row.length;k++){
  const pts=[[row[i].x,h],[row[i].x,row[i].z],[row[j].x,row[j].z],[row[k].x,row[k].z],[row[k].x,-h]],legs=pts.slice(1).map((p,n)=>[pts[n],p])
  if(legs.some(l=>between(l,mouth))&&!foes.some(f=>legs.some(([a,b])=>gap(f.x,f.z,...a,...b)-(f.base||0)<mobeel.clear)))return true
 }
 return false
}
const capital=s=>!s.escort&&!s.fixed
export function portFacts(ships,atk){
 return {cruisers:ships.filter(s=>s.team===atk&&mobeel.cruisers.includes(s.cls)),forts:ships.filter(s=>s.narrows),lost:ships.filter(s=>s.team!==atk&&capital(s)&&s.dead)}
}
/* The first side to reach its objective: a team, null if both did at once, undefined while neither has.
   "Without these the Mobeel's defences cannot be destroyed or captured": once no Imperial capital ship is left, fled or destroyed, Chaos has held. */
export function portWinner(ships,atk,live,h){
 const f=portFacts(ships,atk),down=f.forts.filter(s=>s.dead).length
 const chaos=!!f.cruisers.length&&f.cruisers.every(s=>s.dead)||ships.length>0&&!ships.some(s=>s.team===atk&&capital(s)&&live(s))
 const navy=!!f.forts.length&&down===f.forts.length||down>0&&!!f.lost.length&&lineHeld(ships.filter(s=>s.team===atk&&capital(s)&&live(s)),ships.filter(s=>s.team!==atk&&!s.fixed&&live(s)),h)
 return chaos&&navy?null:chaos?1-atk:navy?atk:undefined
}
export function portReport(ships,atk){const f=portFacts(ships,atk),n=a=>a.filter(s=>s.dead).length+'/'+a.length;return 'Forts destroyed '+n(f.forts)+' · Imperial cruisers destroyed '+n(f.cruisers)+(f.lost.length?' · Chaos capital ship destroyed':'')}
