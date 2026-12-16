// Exact alternatives to a rectangular zone. Explicit map coordinates, any vertex order.
const side=(a,b,p)=>(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x)
export function contains674(zone,p){
 if(zone.r!=null){const d=Math.hypot(p.x-zone.x,p.y-zone.y);return d<=zone.r&&d>=(zone.inner??0)}
 if(!zone.vertices||zone.vertices.length<3)throw Error('supply original polygon')
 let yes=false;const vs=zone.vertices
 for(let i=0,j=vs.length-1;i<vs.length;j=i++){
  const a=vs[j],b=vs[i];if(Math.abs(side(a,b,p))<1e-7&&(p.x-a.x)*(p.x-b.x)<=0&&(p.y-a.y)*(p.y-b.y)<=0)return true
  if((a.y>p.y)!==(b.y>p.y)&&p.x<a.x+(b.x-a.x)*(p.y-a.y)/(b.y-a.y))yes=!yes
 }
 return yes
}
export function regions674(regions){return (team,x,y)=>{const q=regions.filter(z=>z.team===team);return q.length===0||q.some(z=>contains674(z,{x,y}))}}
// Tight search windows for stem placement. A region is explicit, never inferred from a label.
export function windows674(regions,rows,[w,h]){
 const rest=rows.filter(s=>!regions.some(r=>s.startsWith((r.team?'b':'a')+' ')))
 for(const r of regions){
  if(![0,1].includes(r.team))throw Error('region team')
  const pts=r.vertices??[{x:r.x-r.r,y:r.y-r.r},{x:r.x+r.r,y:r.y+r.r}]
  if(pts.length<2||r.r!=null&&(!(r.r>0)||r.inner>r.r))throw Error('invalid region')
  const xs=pts.map(p=>p.x),ys=pts.map(p=>p.y),x=Math.max(0,Math.min(...xs)),y=Math.max(0,Math.min(...ys))
  rest.push([r.team?'b':'a',x,y,Math.min(w,Math.max(...xs))-x,Math.min(h,Math.max(...ys))-y,'Region'].join(' '))
 }return rest
}
export function diagonal674(record,topTeam){
 if(record.sheet!==11||![0,1].includes(topTeam))throw Error('choose the top zone')
 const [top,bottom]=record.diagonals,[w,h]=record.table
 return [{team:topTeam,vertices:[{x:top[0],y:top[1]},{x:w,y:0},{x:top[2],y:top[3]}]}, {team:1-topTeam,vertices:[{x:bottom[0],y:bottom[1]},{x:0,y:h},{x:bottom[2],y:bottom[3]}]}]
}
