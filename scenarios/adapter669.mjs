// Only use printed rectangles and explicit tables. Caller can supply a placement for a nonrectangular zone.
import {facts667} from './auto667.mjs'
import {director631} from './director631.mjs'
export function adapter669(record,review,units,points,turn,options){
 const sheet=record.sheet,obs=options.facts??{},facts=facts667(sheet,units,{turn,...obs})
 if(!record.manual)return options.facts?review.settle({...points,units,turn,...facts}):null
 if([184,203,191].includes(sheet)&&!options.facts)return null
 if(sheet>=136&&sheet<=153&&!options.facts)return null
 const normalized=units.map((u,i)=>({...u,id:String(i),reserve:false}))
 const driver=director631(record,{read:()=>({units:normalized,turn}),command:e=>({result:review.model.session().apply(e).winner})})
 const result=driver.event({kind:'resolve',end:true,facts,points,escapeEdge:options.escapeEdge,possession:options.possession})
 return result.result??null
}
export function layout669(table,zones,opts){
 const [w,h]=table
 return zones.filter(row=>/^[ab] /.test(row)).map(row=>{
  const [team,x,y,dx,dy]=row.split(' '),a=Number(x),b=Number(y),width=Number(dx),height=Number(dy)
  if(!(width>0&&height>0&&a>=0&&b>=0&&a+width<=w&&b+height<=h))throw Error('zone beyond table')
  const sx=a+width/2-w/2,sz=b+height/2-h/2
  return {team:team==='a'?0:1,x0:(a-w/2)/10,x1:(a+width-w/2)/10,z0:(b-h/2)/10,z1:(b+height-h/2)/10,yaw:opts.facing?.[team]??opts.yaw??(width<height?(sx<0?-Math.PI/2:Math.PI/2):sz>0?0:Math.PI),div:0}
 })
}
