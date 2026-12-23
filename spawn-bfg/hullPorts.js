// Conformal dark tube lining. Sample the local armour slope around every lip.
export function bore(g,x,y,w,h,front){
 const ring=(r,d)=>Array.from({length:20},(_,i)=>{const a=i*Math.PI/10,u=x+w*r*Math.cos(a),v=y+h*r*Math.sin(a);return [u,v,front(u,v)-d]})
 const a=ring(1,.0017),b=ring(.86,.0024),c=ring(.62,.0019),o=[x,y,front(x,y)-.0018]
 g.save();g.metalness(.1);g.roughness(.94)
 for(let i=0;i<20;i++){
  const j=(i+1)%20
  g.color(.27,.021,245);g.quad(a[i],b[i],b[j],a[j]);g.color(.16,.015,250);g.quad(b[i],c[i],c[j],b[j]);g.color(.069,.007,250);g.tri(c[i],o,c[j])
 }
 g.restore()
}
