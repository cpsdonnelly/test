// Permit only committed deployments. Resolve entry at the supplied printed edge; never place absent reserves on board.
export function force655(record,choices){
 const [width,height]=record.table
 const limits=choices.caps||[record.sides?.a?.points,record.sides?.d?.points]
 const cost=[0,0],seen=new Set()
 return {add(s){const t=s.side==='a'?0:s.side==='d'?1:-1;if(t<0||s.id==null||seen.has(s.id)||!Number.isFinite(s.points)||s.points<0||limits[t]!=null&&cost[t]+s.points>limits[t])throw Error('illegal roster entry');cost[t]+=s.points;seen.add(s.id)},
 edge(name,at){const vertical=name==='left'||name==='right';if(!vertical&&!['top','bottom'].includes(name)||at<0||at>(vertical?height:width))throw Error('edge');return vertical?{x:name==='left'?0:width,y:at}:{x:at,y:name==='top'?0:height}},cost:()=>cost.slice()}
}
