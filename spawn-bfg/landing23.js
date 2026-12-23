// Keep the roll, edge and inward heading; the captain supplies the coordinate.
export function edgeStrip(side,w,h,depth=1){
 const a=side>1?1:0,sign=side%2?1:-1,x=a?sign*w:0,z=a?0:sign*h
 return {x0:a?Math.min(x,x-sign*depth):-w,x1:a?Math.max(x,x-sign*depth):w,z0:a?-h:Math.min(z,z-sign*depth),z1:a?h:Math.max(z,z-sign*depth),yaw:[Math.PI,0,-Math.PI/2,Math.PI/2][side]}
}
export function landingLayout(ships,zone,p,blocked){
 const {x0,x1,z0,z1,yaw}=zone,side=Math.abs(Math.sin(yaw))>.5
 const [lo,hi,near,far,axis,depth]=side?[z0,z1,x0,x1,p[1],p[0]]:[x0,x1,z0,z1,p[0],p[1]]
 const radius=Math.max(...ships.map(s=>s.base)),pitch=2*radius+.016
 const cols=Math.min(ships.length,Math.floor((hi-lo+.016001)/pitch)),rows=Math.ceil(ships.length/Math.max(1,cols))
 if(cols<1||near+2*radius+(rows-1)*pitch>far+.000001)return {ok:false,spots:[],yaw}
 const sign=side?Math.sign(Math.sin(yaw)):Math.sign(Math.cos(yaw)),inset=(rows-1)*pitch/2
 const d=Math.max(near+radius+inset,Math.min(far-radius-inset,depth))
 let ok=axis>=lo-.65&&axis<=hi+.65&&depth>=near-.85&&depth<=far+.85
 const spots=ships.map((s,i)=>{
  const row=Math.floor(i/cols),count=Math.min(cols,ships.length-row*cols),a=(count-1)*pitch/2
  const pos=Math.max(lo+radius+a,Math.min(hi-radius-a,axis))+(i%cols)*pitch-a,offset=d+sign*(inset-row*pitch)
  const inward=zone.touch23?(sign>0?far-s.base:near+s.base):offset
  const x=side?inward:pos,z=side?pos:inward
  if(blocked(s,x,z))ok=false
  return {s,x,z}
 })
 if(zone.anchor23){const a=spots[0],b=spots[spots.length-1];ok=ok&&zone.anchor23((a.x+b.x)/2,(a.z+b.z)/2)}
 if(zone.touch23&&rows>1)ok=false
 return {ok,spots,yaw,div:0}
}
export function roomOnEdge(ships,Z,blocked){
 const side=Math.abs(Math.sin(Z.yaw))>.5
 for(let j=0;j<=Math.ceil(((side?Z.x1-Z.x0:Z.z1-Z.z0))/.1);j++){
  for(let i=0;i<=Math.ceil((side?Z.z1-Z.z0:Z.x1-Z.x0)/.05);i++){
   const p=[Z.x0+(side?j*.1:i*.05),Z.z0+(side?i*.05:j*.1)]
   if(landingLayout(ships,Z,p,blocked).ok)return true
  }
 }
 return false
}
