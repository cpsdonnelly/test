/* Surprise at Lachlon II, Fanatic Online 27: a crippled flagship runs for a worn-out station between two moons. */
export const lachlonField={belt:{x:-8,z:-3,a:1,b:3,dims:'20 × 60cm'},step:1,zones:6,vanguardReach:1.5}
export const lachlonStation={pts:130,batteryRange:30}
export const lachlonFlags={
 runner:{cls:'emperor',name:'Legatus Stygies',hits:10,terms:{hurt:.5}},
 hunter:{cls:'repulsive',name:'Foe-Reaper',terms:{dead:1.25}}
}
const gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
/* The planet fills the north-east corner. Each moon rolls a 15 degree zone and D6 x 10cm from its centre.
   A roll that leaves no room for the planet, the other moon or the station is thrown again. */
export function lachlonLayout(halfW,halfD,r,moonR,base,die){
 const planet={x:halfW-r,z:r-halfD},{step,zones}=lachlonField
 const roll=()=>{const a=(die()-.5)*Math.PI/2/zones,d=die()*step;return {x:planet.x-d*Math.cos(a),z:planet.z+d*Math.sin(a)}}
 for(let i=0;i<400;i++){
  const moons=[roll(),roll()],station={x:(moons[0].x+moons[1].x)/2,z:(moons[0].z+moons[1].z)/2}
  if(moons.every(m=>gap(m,planet)>r+moonR&&gap(m,station)>moonR+base+.05)&&gap(station,planet)>r+base+.05)return {planet,moons,station}
 }
 const moons=[{x:planet.x-3,z:planet.z+.4},{x:planet.x-.4,z:planet.z+3}]
 return {planet,moons,station:{x:planet.x-1.7,z:planet.z+1.7}}
}
export const runnerOf=ships=>ships.find(s=>s.homeward)
export const stationOf=ships=>ships.find(s=>s.wornStation)
/* Attacker wins on the kill, defender once the docked flagship has lived through a turn or no hunter is left. */
export function lachlonWinner(ships,atk,hunted){
 const s=runnerOf(ships);if(!s)return undefined
 if(s.dead)return atk
 return s.savedAt!=null||!hunted&&!s.off?1-atk:undefined
}
/* 1 = the hunters' win, -1 = the runner's. */
export function lachlonProgress(ships,atk){
 const s=runnerOf(ships),port=stationOf(ships);if(!s||!port)return 0
 if(s.dead)return 1
 const near=s.off?0:s.dockedAt!=null?1:Math.max(0,1-gap(s,port)/14),v=.6*(1-s.hp/s.maxHp)-.7*near
 return s.team===atk?-v:v
}
/* She feels the dock from anywhere on the table, and values a heading that brings her nearer next turn. */
export function havenPull(ships,s,x,z,[fx,fz],move){
 const port=s.homeward&&stationOf(ships);if(!port)return 0
 const at=gap({x,z},port);if(at<=s.base+port.base+.03)return 1
 return Math.max(0,.9-(.5*at+.5*gap({x:x+fx*move,z:z+fz*move},port))/14)
}
