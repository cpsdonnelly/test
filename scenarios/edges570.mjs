// Tactica Voidis p.84. Along-edge distances in cm. A blocked interval is OPEN:
// at exactly the requested clearance the position is legal. Never pick a corner until the entire edge is blocked.
export function edge570([w,h],edge){
 const vertical=['left','right'].includes(edge);if(!vertical&&!['top','bottom'].includes(edge))throw Error('edge')
 const length=vertical?h:w
 const point=d=>{if(!Number.isFinite(d)||d<0||d>length)throw Error('off edge');return vertical?{x:edge==='left'?0:w,y:d}:{x:d,y:edge==='top'?0:h}}
 function span(s,r){const d=vertical?Math.abs(s.x-point(0).x):Math.abs(s.y-point(0).y),u=vertical?s.y:s.x;if(d>r)return null;const a=Math.sqrt(r*r-d*d);return [u-a,u+a]}
 return {length,point,span}
}
export function reserve570(r,roll,friends,enemies){
 if(!Number.isInteger(roll)||roll<1||roll>6)throw Error('expected d6')
 const edge=r.reserve.edges[roll-1],{length,point,span}=edge570(r.table,edge)
 const near=friends.map(s=>span(s,r.reserve.friendly)).filter(Boolean),blocked=enemies.map(s=>span(s,r.reserve.enemy)).filter(Boolean)
 const clear=d=>!blocked.some(([x,y])=>x<d&&d<y)
 const corner=!near.length&&![0,length,...blocked.flat()].some(d=>d>=0&&d<=length&&clear(d))
 function legal(d){point(d);if(near.length)return near.some(([x,y])=>x<=d&&d<=y);return corner?d===0||d===length:clear(d)}
 return {edge,legal,corner,friendly:near.length>0,point}
}
export function pursuit570(r,front,turn){
 if(!Number.isInteger(turn)||turn<1||!['left','right'].includes(front))throw Error('pursuit')
 const [w,h]=r.table,reach=Math.min(w,(turn-1)*r.reserve.perTurn)
 const legal=(x,y)=>Number.isFinite(x)&&Number.isFinite(y)&&x>=0&&x<=w&&y>=0&&y<=h&&((front==='left'?x:w-x)===0||((y===0||y===h)&&(front==='left'?x:w-x)<=reach))
 return {reach,legal}
}
