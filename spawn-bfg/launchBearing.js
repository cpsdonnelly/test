// Deployment-only bearing authority. Offset clockwise from a zone's normal.
// The heading is not a movement turn or an order.
export const adjustedYaw=(yaw,degrees)=>yaw-degrees*Math.PI/180
export const turnBearing=(degrees,delta)=>delta===0?0:(degrees+delta+540)%360-180
export const labelBearing=degrees=>degrees===0?'AHEAD':Math.abs(degrees)===180?'ASTERN':(degrees<0?'L ':'R ')+Math.abs(degrees)+'°'
export function matchHeading(key,defender,steps,slot){
 const step=launchRule(key,defender,key?.startsWith('fan'))
 const value=steps?.[sharedFacing(key,defender)?0:slot]||0
 return step&&Number.isInteger(value)&&Math.abs(value)<=180&&value%step===0?value:0
}
export function bearingButtons(hud,put,plate,step,degrees,change,confirm,back,ok){
 const ui=hud.bearings??=[]
 let i=0
 if(step){
  const [x,y,width,height]=canvas.safeArea,w=Math.min(370,width-58),left=x+8,bottom=canvas.height-y-height+10
  const key=(text,lo,hi,row,fn,gold=false)=>{
   let b=ui[i++];if(!b){b=spawn({text:'',style:'display:none;',press:{}});ui.push(b);globalThis.bfgBoxes.push(b)}
   put(b,'text',text);put(b,'style',plate+`position:absolute;z-index:28;left:${left+lo*w}px;bottom:${bottom+row*48}px;width:${w*(hi-lo)-3}px;height:45px;display:flex;justify-content:center;align-items:center;padding:0;color:${!fn?'#e89081':gold?'#ffd478':'#a9e1ff'};font:bold ${w<300?11:13}px Georgia;text-align:center;background:${gold?'#40291a':'#121725'};border:1px solid ${gold?'#ddac61':'#536e8b'};`)
   if(fn&&globalThis.deckPress1046(b))fn()
  }
  bearingLayout(key,step,degrees,change,confirm,back,ok)
 }
 for(;i<ui.length;i++)put(ui[i],'style','display:none;')
}
// XR 14, Deployment: a compulsory arrow is not the same as an initial default.
export function launchRule(key,defender,restricted=false){
 if(restricted||['engage','clash','rear','bait','parol132','pelu','hidden','gauntlet'].includes(key))return 0
 if(defender&&['raid','alien135','ambush'].includes(key))return key==='raid'?90:5
 return 5
}
export function sharedFacing(key,defender){return defender&&['raid','alien135','ambush'].includes(key)}

export function bearingLayout(key,step,degrees,change,confirm,back,ok){
  if(step===5){
   key('↶ 45°',0,.18,1,()=>change(-45));key('↶ 5°',.18,.35,1,()=>change(-5));key(labelBearing(degrees),.35,.65,1,()=>change(0));key('5° ↷',.65,.82,1,()=>change(5));key('45° ↷',.82,1,1,()=>change(45))
  }else if(step>0){key('↶ '+step+'°',0,.31,1,()=>change(-step));key(labelBearing(degrees),.31,.69,1,()=>change(0));key(step+'° ↷',.69,1,1,()=>change(step))}
  else key('FIXED HEADING',0,1,1,null)
  key('‹ BACK',0,.36,0,back);key(ok?'DEPLOY  ›':'REPOSITION',.36,1,0,ok?confirm:null,true)
}
