// Shared solar bearing and drive caps. Into / away / abeam.
export function aspect(yaw,sun){const d=sun?-Math.sin(yaw)*sun.x-Math.cos(yaw)*sun.z:-1;return d>Math.SQRT1_2+1e-6?0:d< -Math.SQRT1_2-1e-6?1:2}
export function reach(s,i,crippled){const c=s.crit||s;return Math.max(0,s.spd[i]-(c.slow||0)*5-(crippled?5:0)-(s.sailSlow?5:0)-(c.thrusters?10:0))*.1}
export function leg(s,order,k){const tm=s.engine||order===16||order===40?0:s.turn*Math.PI/180,speeds=s.spd.map((_,i)=>k===2?0:reach(s,i,s.hp<=s.max/2));return {min:0,max:speeds[aspect(s.yaw,s.sun)],piv:0,tm,turns:tm?1:0,speeds,step43:true}}
export function solarPath(s,row,order){let x=s.x,z=s.z,yaw=s.yaw,len=0;const pivotAt={x,z};let second257=null
 for(let i=0;i<(s.sailDamage?1:order===24?3:2);i++){
 const r=leg({...s,yaw},order,i);yaw-=Math.max(-r.tm,Math.min(r.tm,row[2+i]/10000*Math.PI/180));if(i===2)break
 const d=Math.max(0,Math.min(r.speeds[aspect(yaw,s.sun)]+(order===40&&!i?(s.boost||0)*.1:0),row[i]/100000));x-=Math.sin(yaw)*d;z-=Math.cos(yaw)*d;len+=d;if(!i)second257={x,z}
 }return {x,z,yaw,len,pivotAt,second257}}
export function stage(h,r,name,path){h.typed=true;h.stepName=name;h.r=r;h.limit=Math.round(r.tm*180/Math.PI);h.options=()=>[];h.stepPath=path;h.maxStep=r.max;return h}
export function solarEditor(h,prior){const row=prior||[0,0,0,0,0,2],s=h.s,k=h.legIndex||0;h.solar=row
 const base=solarPath(s,row,h.order),r=leg({...s,yaw:base.yaw},h.order,k)
 return stage(h,r,k===2?'FINAL TURN':`SAIL ${k+1}`, (angle,d)=>{
 const yaw=base.yaw-angle*Math.PI/180,i=aspect(yaw,s.sun),cap=r.speeds[i];const data=[...row];if(k<2)data[k]=Math.round(Math.min(d,cap)*100000);data[k+2]=Math.round(angle*10000);h.nextSolar=data
 const p=solarPath(s,data,h.order);return {...p,valid:true,cap43:cap,aspect43:i,off:[p,p.second257].some(t=>t&&(Math.abs(t.x)>6||Math.abs(t.z)>4))}
 })}
// A duel receives the thrust die only at phase resolution. The player files
// conditional headings at each 20 cm mark, including a possible final pivot.
function baseDrive(s){return Math.max(0,s.speed-(s.thrusters?10:0)-(s.hp<=s.max/2?5:0))}
export function drivePath(s,row,boost){let x=s.x,z=s.z,yaw=s.yaw,left=baseDrive(s)+boost;const drivePoints=[]
 while(left>0){const cm=Math.min(20,left);x-=Math.sin(yaw)*cm/10;z-=Math.cos(yaw)*cm/10;left-=cm
 if(cm===20&&!s.engine&&drivePoints.length<5)yaw-=Math.max(-s.turn,Math.min(s.turn,(row[drivePoints.length]||0)/10000))*Math.PI/180
 drivePoints.push({x,z})}
 return {x,z,yaw,drivePoints,pivotAt:drivePoints[0]||{x,z},second257:drivePoints[1]||null,valid:true,len:(baseDrive(s)+boost)/10,off:drivePoints.some(p=>Math.abs(p.x)>6||Math.abs(p.z)>4)}
}
export function drivePlan(q){q.drive=[0,0,0,0,0,3];q.marks=Math.min(5,Math.floor((baseDrive(q.s)+60)/20));q.limit=q.s.engine?0:q.s.turn;q.project=row=>drivePath(q.s,row,60)}
