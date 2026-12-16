// XR14 Convoy. The 60 x 20 inset fits three columns: four would need
// 3 * sqrt(30²-20²) > 60 cm along x. Never nudge contacts into the margin.
export function grid357(rand){return [-3,0,3].map(x=>({x,z:rand()*2-1,count:0}))}
export function pick357(cells,x,z){
 const open=cells.filter(c=>c.count===Math.min(...cells.map(q=>q.count)))
 const p=open.sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0]
 if(!p.count)p.z=Math.min(1,Math.max(-1,z));p.count++
 return {x:p.x,z:p.z}
}
export function line357(ships,c,t,enemies,hw=6,hd=4){
 const axis=Math.atan2(c.z-t.z,c.x-t.x),spots=[],nearest=Math.min(...enemies.map(e=>Math.hypot(c.x-e.x,c.z-e.z)))
 for(const s of ships){let spot=null
 for(let ring=0;ring<18&&!spot;ring++)for(let i=0;i<48&&!spot;i++){
 const angle=axis+Math.ceil(i/2)*(i%2?-1:1)*Math.PI/24,r=ring*.18,x=c.x+r*Math.cos(angle),z=c.z+r*Math.sin(angle)
 if(Math.abs(x)>hw-s.base||Math.abs(z)>hd-s.base||spots.some(p=>Math.hypot(p.x-x,p.z-z)<p.s.base+s.base+.005))continue
 if(enemies.some(q=>Math.hypot(q.x-x,q.z-z)+1e-6<nearest))continue
 if(spots.length&&!spots.some(p=>Math.hypot(p.x-x,p.z-z)<=1))continue
 spot={x,z,s}
 }
 if(!spot)return null
 spots.push(spot)
 }return spots
}
