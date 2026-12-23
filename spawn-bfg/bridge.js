// Shared helm materials and thumb keys, for both captain screens.
export const PLATE = "background: linear-gradient(#2a2230, #17121b); border: 2px solid #8a6a32; box-shadow: 0 0 0 1px #000, 0 6px 18px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,220,160,.15); border-radius: 6px; color: #f1e6d0; font-family: Georgia, serif;"
export function thumb(x,w,bottom,lit){return PLATE+`position:absolute;left:${x}%;width:${w}%;bottom:calc(env(safe-area-inset-bottom) + ${bottom}px);height:46px;font:bold 13px Georgia;line-height:42px;text-align:center;color:${lit?'#ffd23f':'#a4e2ff'};${lit?'border-color:#ffd23f;':''}`}
export const finish='letter-spacing:.1em;color:#ffd23f;background:linear-gradient(#4a2a5a,#2a1634);'
export const amber='background:linear-gradient(#5a3a1a,#2e1c0c);border-color:#c98a2e;color:#ffb35a;'
export function bridgeStyle(id,col){
 const small=canvas.width<700||canvas.height<540
 const base=PLATE+`color:${col};padding:0 3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:bold ${small?12:14}px Georgia;line-height:36px;height:40px;`
 if(id==='status')return PLATE+'color:#ffd23f;white-space:pre;overflow:hidden;text-overflow:ellipsis;font:bold '+(small?11:14)+'px/15px Georgia;padding:2px 1px;max-height:'+(canvas.height<480?38:55)+'px;'
 if(id==='lock')return base+finish+`right:calc(env(safe-area-inset-right) + 12px);bottom:calc(env(safe-area-inset-bottom) + 14px);width:calc((100% - env(safe-area-inset-left) - env(safe-area-inset-right)) * .43);height:46px;line-height:42px;font-size:${small?11:17}px;`
 if(['fish','cap','bloodRaid','fieldPick','retry','air257','which259','screen98','splitOrder','nearest1413','clear1412','no1412'].includes(id))return base+(id==='clear1412'||id==='nearest1413'?'':amber)+`font-size:${small?11:13}px;line-height:14px;white-space:normal;display:flex;align-items:center;justify-content:center;`
 return ''
}
// Keep the centre of the chart open in landscape, including on desktops.
export function wings(id){
 const [x,y,w,h]=canvas.safeArea
 if(w<600||w<h*1.26)return ''
 const left=['bridgeRoster','soleBridge','bridgeShip','bridgeNext','clearBridge','fieldPick','which259','air257','nearestBridge'],right=['bridgeOrder','retry','no1412','reload','courseBridge','lock','fish','cap','bloodRaid','screen98','splitOrder']
 const l=left.indexOf(id),r=right.indexOf(id)
 if(id==='status')return `${h<480?'font-size:10px;line-height:11px;padding:0;':''}width:${Math.min(470,w*.5)}px;`
 if(id==='bridgeHint')return `width:${Math.min(w*.44,460)}px;bottom:calc(env(safe-area-inset-bottom) + 10px);`
 if(l<0&&r<0)return ''
 const row=l>=0?[3,3,2,1,0,4,5,4,5][l]:[3,3,3,2,1,0,2,3,3,5,4][r]
 const width=Math.min(228,Math.floor(w*.235)),pitch=Math.min(53,Math.floor((h-48)/6)),fs=h<480?11:13
 return `left:${l>=0?x+5:x+w-width-5}px;bottom:calc(env(safe-area-inset-bottom) + ${5+row*pitch}px);width:${width}px;height:${pitch-4}px;display:flex;align-items:center;justify-content:center;font:bold ${fs}px/1.08 Georgia;padding:1px 2px;white-space:normal;overflow:hidden;`
}
