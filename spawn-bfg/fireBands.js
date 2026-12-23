// The ordinary range vectors remain the outer direct-fire limit for each arc.
// Extra rows in marks store shorter radii, then independent Nova inner/outer rims.
export const faces23=['front','left','right','rear']
export function addReach(m,offset,side,w){
 const i=faces23.indexOf(side)
 if(i<0)return
 const base=(offset===8?194:200)*4+i
 if(w.nova){
  m[base+16]=(w.min??30)*.1;m[base+20]=(w.range??150)*.1
  return
 }
 let value=Math.fround((w.range||w.speed||30)*.1)
 for(let j=-1;j<4;j++){
  const k=j<0?offset+i:base+4*j,prior=m[k]
  if(prior==null||prior===value)return
  if(value>prior){m[k]=value;if(!prior)return;value=prior}
 }
}
