import {solarPath} from './sailCourse.js'
import {newBearing} from './helm.js'
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),rad=Math.PI/180
export function limits(s,order){
 const speed=Math.max(0,s.speed-(s.thrusters?10:0)-(s.hp<=s.max/2?5:0))*.1
 const max=order===48?speed/2:speed,piv=order===48?0:(s.pivot||0)*.1
 const tm=s.engine||order===16||order===40||max<piv?0:(s.turn??45)*rad
 return {max,min:order===48?0:speed/2,piv,tm,turns:tm?order===24?2:1:0}
}
export function encode(h){return [...h.lengths.map(v=>Math.round(v*100000)),...h.angles.map(v=>Math.round(v*10000)),1]}
export function writePlot(book,index,plan){
 const a=Array.from(book.plots||[]),k=index*6
 if(!plan&&!a[k+5])return
 while(a.length<k+6)a.push(0)
 for(let i=0;i<6;i++)a[k+i]=plan?.[i]||0
 book.plots=a
}
export function readPlot(o,i){const k=i*6;return o.plots?.[k+5]?Array.from({length:6},(_,j)=>o.plots[k+j]):null}
export function sail(s,row,order){
 if(row[5]===2&&s.spd)return solarPath(s,row,order)
 const r=limits(s,order),len=clamp((row[0]+row[1]+row[2])/100000,r.min,r.max)
 const a=clamp(row[0]/100000,Math.min(r.piv,len),len),b=clamp(row[1]/100000,0,len-a)
 const angle=i=>clamp(row[i]/10000*rad,-r.tm,r.tm)
 const y=s.yaw-(a+1e-7>=r.piv?angle(3):0),second=r.turns===2&&b+1e-7>=r.piv&&row[4]!==0
 const yaw=y-(second?angle(4):0),leg=(p,d,t)=>({x:p.x-d*Math.sin(t),z:p.z-d*Math.cos(t)})
 const pivotAt=leg(s,a,s.yaw),second257=second?leg(pivotAt,b,y):null
 return {...leg(second257||pivotAt,len-a-(second?b:0),yaw),pivotAt,second257,yaw}
}
export function editor(s,order,tap,last,span){
 const r=limits(s,order),two=r.turns===2
 const h=newBearing(s,{...r,piv:Math.min(r.max,r.piv)},two?tap:null,(pts)=>{let len=0;for(let i=1;i<pts.length;i++)len+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);return {len,valid:true,x:pts.at(-1)[0],z:pts.at(-1)[1]}},()=>true)
 if(last&&!tap){for(let i=0;i<3;i++)h.lengths[i]=last[i]/100000;for(let i=0;i<2;i++)h.angles[i]=last[i+3]/10000}
 else if(!two){
 const dx=tap?tap[0]-s.x:0,dz=tap?tap[1]-s.z:0,a=tap?-dx*Math.sin(s.yaw)-dz*Math.cos(s.yaw):r.max,b=dx*Math.cos(s.yaw)-dz*Math.sin(s.yaw)
 const sp=tap&&Math.abs(b)>.04&&span(s,r,...tap)
 const t=sp?(b>0?sp.lo:sp.hi):r.tm&&a>=r.piv&&Math.abs(b)>.12?clamp(Math.atan2(b,a-r.piv),-r.tm,r.tm):0
 const p=t?sp?clamp(a-b/Math.tan(t),r.piv,r.max):r.piv:clamp(a,r.min,r.max)
 h.lengths.splice(0,3,p,0,t?clamp((a-p)*Math.cos(t)+b*Math.sin(t),Math.max(0,r.min-p),r.max-p):0);h.angles[0]=t/rad
 }
 h.edit=two&&h.can?1:0;h.single=!two;h.order=order
 const refresh=h.refresh
 h.refresh=()=>{refresh();const q=sail(s,encode(h),order);Object.assign(h.path,q);h.path.off=[q.pivotAt,q.second257,q].some(p=>p&&(Math.abs(p.x)>6||Math.abs(p.z)>4))}
 h.refresh();return h
}
