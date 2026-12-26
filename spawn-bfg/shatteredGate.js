/* The Shattered Gate, Warp Rift 47 p.28. Distances are measured to the gate's centre, as the printed rings are drawn. */
export const webGate={hits:10,armour:6,turrets:3,base:.6,field:4,guard:3,clear:1.5,blast:1.5,hold:1,arrive:3,broken:200,kept:300}
const gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export const gateOf=ships=>ships.find(s=>s.webGate)
/* A capital ship within 10cm of the gate, with no enemy ship within 10cm of that ship. */
export const holdsGate=(ships,team,alive)=>{
 const gate=gateOf(ships),fit=s=>!s.webGate&&!s.hulk&&!s.low&&!s.off&&alive(s)
 return !!gate&&!gate.dead&&ships.some(s=>s.team===team&&!s.escort&&fit(s)&&gap(s,gate)<=webGate.hold+1e-6&&!ships.some(q=>q.team!==team&&fit(q)&&gap(q,s)<=webGate.hold+1e-6))
}
/* `keeper` is the Eldar side, or null with no Eldar present; `by` is the side that broke the gate. */
export const gateScore=(state,ships,team,alive)=>{
 if(!state)return 0
 const keeps=state.keeper===team
 if(gateOf(ships)?.dead)return state.by===team&&!keeps?webGate.broken:0
 return (keeps?!holdsGate(ships,1-team,alive):holdsGate(ships,team,alive))?webGate.kept:0
}
export const gateReport=(state,ships,alive,name)=>{
 if(gateOf(ships)?.dead)return 'Gate destroyed'+(state.by===state.keeper?'':' by '+name(state.by)+' · +'+webGate.broken+' VP')
 const own=[0,1].filter(t=>gateScore(state,ships,t,alive))
 return own.length?own.map(name).join(' and ')+' hold'+(own.length>1?'':'s')+' the gate · +'+webGate.kept+' VP':'Nobody holds the gate'
}
/* The two 30cm strips, or the ring around the gate for an Eldar protector. */
export const gateZone=(state,team,atk,w,h)=>{
 if(state?.keeper===team&&team!==atk)return [{x0:-webGate.guard,x1:webGate.guard,z0:-webGate.guard,z1:webGate.guard,yaw:state.top===team?Math.PI:0,div:0,ring:{x:0,z:0,planet:webGate.base,band:webGate.guard-webGate.base}}]
 const top=state?.top===team
 return [{x0:-w,x1:w,z0:top?-h:h-webGate.guard,z1:top?webGate.guard-h:h,yaw:top?Math.PI:0,div:0}]
}
export const phenomenaKinds=['rocks','cloud','cloud','planet']
/* One squadron of escorts or a single cruiser, never the whole fleet. */
export const mayWait=(units,kind)=>units.length<2?[]:units.filter(u=>u.escort||u.ships.length===1&&['cr','lc'].includes(kind(u.ships[0].cls)))
/* Places around the gate's rim, bases touching it, nearest to the chosen side first. */
export function rimSpots(ships,angle,free){
 const spots=[]
 for(const s of ships){
  const r=webGate.base+s.base+.005
  for(let i=0;i<120;i++){
   const a=angle+(i%2?-1:1)*Math.ceil(i/2)*Math.PI/60,x=r*Math.cos(a),z=r*Math.sin(a)
   if(!free(s,x,z)||spots.some(q=>Math.hypot(q.x-x,q.z-z)<q.s.base+s.base+.01))continue
   spots.push({s,x,z,yaw:Math.atan2(-Math.cos(a),-Math.sin(a))});break
  }
 }
 return spots.length===ships.length?spots:null
}
