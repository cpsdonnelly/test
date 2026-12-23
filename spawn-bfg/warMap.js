// Campaign chart • keep print bearings; separate crowded system markers at pocket scale.
const pool=[]
let used=0,cache=null
function trim(n){while(used>n)pool[--used].style='display:none'}
export function hideMap(){trim(0)}
function layout(nodes,w,h){
 const xs=nodes.map(a=>a[2]),ys=nodes.map(a=>a[3])
 function project(list,size){const lo=Math.min(...list),range=Math.max(...list)-lo;return list.map(v=>range?20+(v-lo)*(size-40)/range:size/2)}
 const X=project(xs,w),Y=project(ys,h)
 const p=X.map((x,i)=>[x,Y[i]])
 for(let pass=0;pass<24;pass++){
 let moved=false
 for(let i=0;i<p.length;i++)for(let j=0;j<i;j++){
 const a=p[i],b=p[j],dx=a[0]-b[0],dy=a[1]-b[1],d=Math.hypot(dx,dy)
 if(d>=36)continue
 moved=true
 const k=(36.2-d)/2/(d||1)
 for(const s of [1,-1]){const q=s===1?a:b;q[0]=Math.max(19,Math.min(w-19,q[0]+s*k*(d?dx:1)));q[1]=Math.max(19,Math.min(h-19,q[1]+s*k*dy))}
 }
 if(!moved)break
 }
 return p
}
export function mapView({plate,own=[],rival=[],legal=[],selected,x,y,w,h,grade,title,locked}){
 let count=0,hit=null
 function box(z,l,t,width,height,text,css,active=false){
 const b=pool[count]||(pool[count]=spawn({text:'',style:'display:none',press:{}}));count++
 b.text=text;b.style=`position:absolute;z-index:${90+z};left:${x+l}px;top:${y+t}px;width:${width}px;height:${height}px;pointer-events:${active?'auto':'none'};display:flex;align-items:center;justify-content:center;font:12px Georgia;white-space:nowrap;overflow:hidden;${css}`
 return active&&(globalThis.deckPress1046?.(b)??b.press.pressed)
 }
 const ice='#86ddff',red='#ff938c',gold='#ffd47b',top=25,H=h-64
 if(!cache||cache.nodes!==plate.nodes||cache.w!==w||cache.H!==H)cache={nodes:plate.nodes,w,H,p:layout(plate.nodes,w,H)}
 const p=cache.p
 box(0,0,0,w,h,'','background:radial-gradient(ellipse at center,#1c263b,#0a0b17);border:1px solid #554633;')
 const legend=legal.length?152:95
 box(1,9,0,w-legend-10,top,title,`justify-content:flex-start;color:#f5e4bd;font-size:${title.length*7>w-legend-10?11:13}px;`)
 let left=w-legend
 for(const [label,c,width] of [['● You',ice,44],['● Rival',red,48],['◎ Legal',gold,54]]){
 if(left+width>w)break
 box(1,left,0,width,top,label,`color:${c};font:11px sans-serif;`);left+=width
 }
 box(1,8,top,w-16,H,'','border-top:1px solid #493f37;border-bottom:1px solid #493f37;')
 for(let i=0;i<p.length;i++)for(const j of plate.routes[i]){
 if(j<=i)continue
 const [a,b]=p[i],[c,d]=p[j],len=Math.hypot(c-a,d-b),focus=i===selected||j===selected
 box(2,(a+c-len)/2,top+(b+d)/2-1,len,2,'',`background:${focus?'#ccac78':'#647895'};transform:rotate(${Math.atan2(d-b,c-a)}rad);`)
 }
 for(let i=0;i<p.length;i++){
 const [a,b]=p[i],on=i===selected,ok=legal.includes(i),color=own.includes(i)?ice:rival.includes(i)?red:'#c6cfde'
 if(ok)box(3,a-16,top+b-16,32,32,'',`border-radius:50%;border:2px solid ${gold};background:#171521;`)
 if(box(4,a-13,top+b-13,26,26,String(i+1),`border-radius:50%;font:bold 13px Georgia;background:${on?color:'#111526'};color:${on?'#101020':color};border:1px solid ${color};${locked?'':'&:hover{border-color:white;filter:brightness(1.45);} &:active{background:#826637;}'}`,!locked))hit=i
 }
 const i=hit??selected,valid=!!p[i]
 const name=valid?`${i+1}   ${plate.systems[i]}`:plate.name
 const detail=valid?[grade(i),plate.features?.[i]].filter(Boolean).join('   ·   '):''
 box(1,4,h-39,w-8,detail?20:39,name,`color:${gold};font:bold 14px Georgia;`)
 box(1,4,h-20,w-8,18,detail,'color:#d0deee;')
 trim(count);used=count
 return hit
}
