// The source edition is a reference, not the current turn cap or a duel score preview.
import {xrInfo} from './xrInfo.js'
import {sheetInfo} from './sheetInfo.js'

export function sourceRecord(key){
 return xrInfo[key] ?? (key?.startsWith('fan')?sheetInfo[key.slice(3)]:undefined)
}
const lines=value=>Array.isArray(value)?value.join('\n'):value
export function excerpt(info){
 return [lines(info.end),lines(info.victory),info.ruling&&('RULING\n'+lines(info.ruling))].filter(Boolean).join('\n\n')
}
const hidden='display:none;'
const ink='#ffdda1'
const border='border:1px solid #bc9049;border-radius:5px;'
const control=border+`display:flex;align-items:center;justify-content:center;background:linear-gradient(#403148,#1a1223);font:bold 12px Georgia,serif;letter-spacing:.07em;color:${ink}; &:hover {filter:brightness(1.3);} &:active {background:#623e23;}`
function create(make){
 const button=make({style:hidden,press:{},text:'INFO'})
 const close=make({style:control+'position:absolute;right:6px;top:5px;width:72px;height:34px;',press:{},text:'CLOSE'})
 const title=make({style:`font:bold 13px Georgia;color:${ink};letter-spacing:.05em;padding:13px 85px 12px 13px;line-height:18px;overflow-wrap:anywhere;`})
 const source=make({style:'font:bold 12px Georgia;line-height:1.4;color:#a7dbed;white-space:pre-line;overflow-wrap:anywhere;margin-bottom:11px;'})
 const quote=make({style:'font:15px Georgia;line-height:1.45;color:#f6e7cf;white-space:pre-line;overflow-wrap:anywhere;'})
 const body=make({style:hidden,scroll:{},children:[source,quote]})
 const panel=make({style:hidden,children:[title,body,close]})
 return {button,close,title,source,quote,body,panel}
}
// One local, non-modal card. Its lifetime follows the view and selected key, never G or a captain's orders.
export function referenceView(view,request,api){
 const info=request&&sourceRecord(request.key)
 if(!info&&!request?.assigned){
  if(view&&view.button.style!==hidden){view.button.style=hidden;view.panel.style=hidden;view.open=false}
  return view
 }
 view??=create(api.make)
 const {button,panel,body,title,source,quote,close}=view
 const {key,name,place,where}=request
 const changed=key!==view.key||place!==view.place
 if(changed){view.open=false;view.key=key;view.place=place}
 const style='position:absolute;z-index:57;'+control+where
 if(button.style!==style)button.style=style
 if(view.open&&api.hit(close)){view.open=false;api.sound('click',.55)}
 else if(api.hit(button)){
  view.open=!view.open;api.sound('click',.55)
  if(view.open){
   title.text=name.replace(/\s+/g,' ')
   source.text=info?lines(info.source):''
   quote.text=info?excerpt(info):''
   body.scroll.y=0
  }
 }
 if(!view.open){
  if(panel.style!==hidden)panel.style=hidden
  return view
 }
 if(view.open){
  const assigned=request.assigned?.()||''
  const label=[assigned&&('YOUR SUBPLOTS\n'+assigned),info&&lines(info.source)].filter(Boolean).join('\n\n')
  if(source.text!==label)source.text=label
 }
 const [x,y,width,height]=api.area
 const w=Math.min(425,width-(width<550?76:20)),wide=width>1120
 const anchor=wide&&place==='picker'?`right:calc(env(safe-area-inset-right) + 18px);`:`left:${x+(width<550?10:Math.max(9,Math.round((width-w)/2)))}px;`
 const top=y+(place==='battle'&&width<550&&height>=600?196:Math.round(height*(height<480?.12:.21)))
 const frame=`position:absolute;z-index:98;top:${top}px;width:${w}px;max-width:calc(100% - ${x+20}px - env(safe-area-inset-right));${anchor}${border}background:linear-gradient(115deg,#31253a,#151323 65%);box-shadow:0 8px 24px #08040bed;pointer-events:auto;`
 const scroll=`max-height:${Math.min(310,Math.max(90,Math.round(height*.52)-48))}px;overflow-y:auto;padding:12px 14px 16px;border-top:1px solid #745337;background:#100e19;pointer-events:auto;`
 if(panel.style!==frame)panel.style=frame
 if(body.style!==scroll)body.style=scroll
 return view
}
