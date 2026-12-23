import {sections} from './orders465.js'
import {bookDesk} from './warDesk.js'
// The title owns navigation only. All fleets, save status and battles come from the solo game.
export function registerPage(desk,book,element,click,back){
 if(desk.filters)return filters(desk,book,element,click,back)
 if(book.start&&desk.view!=='legacy')return bookDesk(desk,book,element,click,back)
 const [left,top,width,height]=canvas.safeArea
 const w=Math.min(508,width-22),x=left+(width-w)/2,H=Math.min(638,height-14),y=top+(height-H)/2
 const short=H<465,head=short?66:97,foot=short?42:58
 const row=(key,text,dx,dy,bw,bh,active,color='#f7d899',fs=14,extra='')=>element('register_'+key,text,`left:${x+dx}px;top:${y+dy}px;width:${bw}px;height:${bh}px;display:flex;align-items:center;justify-content:center;font-size:${fs}px;line-height:1.24;color:${color};white-space:pre-line;${active?'font-weight:bold;border:1px solid #92734b;background:linear-gradient(100deg,#1b2031,#151727);&:hover{filter:brightness(1.35);}':''}${extra}`,active)
 const names=book.factions,keys=Object.keys(names).filter(k=>book.rows.some(r=>r.faction===k))
 const a=desk.custom??={step:0,picks:[]},stage=a.step
 const fleets=k=>book.rows.filter(r=>r.faction===k),mine=fleets(a.you),foes=fleets(a.foe),own=mine[a.m||0],enemy=foes[a.e||0]
 const saved=book.rows.filter(r=>r.saved),resume=stage===3
 const cap=short?4:7,pages=Math.max(1,Math.ceil(saved.length/cap))
 const items=resume?saved.slice(desk.page*cap,(desk.page+1)*cap):keys.filter(k=>stage!==2||k!==a.foe&&k!==a.you)
 const bottom=H-foot+3,bh=foot-6,go=n=>{click();a.step=n;desk.page=0}
 row('mat','',-4,-4,w+8,H+8,false,'white',14,'background:linear-gradient(150deg,#151824f7,#080a16fa);border:1px solid #745a39;')
 row('head','CUSTOM CAMPAIGN',0,0,w,short?26:38,false,'#ffe5ab',17,'font-weight:bold;letter-spacing:.09em;')
 row('status',book.notice||['1   /   Choose your faction',`2   /   ${names[a.you]}   ·   Choose your main enemy`,`3   /   ${names[a.you]} vs ${names[a.foe]}\nOptional raiders   ·   ${a.picks.length||'none'}`,'Saved commands'][stage],0,short?24:38,w,short?39:52,false,'#c3d9ed',short?12:14)
 const slot=stage===2?(short?30:49):0,cols=resume?1:2,pitch=(H-head-foot-slot*2)/Math.max(1,Math.ceil(items.length/cols))
 for(const [i,k] of items.entries()){
  const on=stage===2&&a.picks.includes(k),label=resume?k.name+'\n'+k.detail:(on?'✓   ':'')+names[k]
  if(row('list'+stage+'_'+i,label,2+i%cols*w/cols,head+Math.floor(i/cols)*pitch,w/cols-4,pitch-4,true,on?'#ffe39b':'#c4d8ea',short||w<370?12:14,on?'background:#503420;border-color:#d6a250;':'')){
   if(resume){click();if(book.open(k.id))return 'play'}
   else if(!stage){a.you=k;a.m=Math.max(0,fleets(k).findIndex(r=>!r.saved));go(1)}
   else if(stage===1){a.foe=k;a.e=0;a.picks=[];go(2)}
   else{click();a.picks=on?a.picks.filter(v=>v!==k):[...a.picks,k]}
   return
  }
 }
 if(row('back','◂ BACK',0,bottom,w*.35,bh,true)||back){go(resume?0:Math.max(0,stage-1));if(!stage){desk.view='';desk.custom=null}return}
 const action=(key,label)=>row(key,label,w*.36,bottom,w*.64,bh,true,'#ffe39b',short?12:14)
 if(book.retry){if(action('retry','RETRY SAVE'))book.retry();return}
 if(!stage&&saved.length&&action('saved','RESUME   ·   '+saved.length))go(3)
 if(resume&&pages>1&&action('next',`MORE   ${desk.page+1}/${pages}   ›`)){click();desk.page=(desk.page+1)%pages}
 if(stage===2&&own&&enemy){
  const locked=own.live||own.pending
  for(const [j,r,list,index] of [[0,own,mine,'m'],[1,enemy,foes,'e']]){
   const cycle=list.length>1&&(!j||!locked)
   if(row('fleet'+j,(j?'Enemy · ':'You · ')+(j&&locked?'Saved opponent':r.name)+(cycle?'   ›':''),2,H-foot-(2-j)*slot,w-4,slot-3,cycle,'#e4d4b7',short?11:13)){click();a[index]=((a[index]||0)+1)%list.length;return}
  }
  if(action('begin',!locked&&!desk.reviewed?'SCENARIOS  ▸':locked?'RESUME SAVED WAR':own.saved?'USE EXISTING REGISTER ▸':'REVIEW FLEETS ▸')){click();if(!locked&&!desk.reviewed){desk.filters=true;return}if(book.open(own.id,locked?null:{prefs:desk.prefs,enemy:enemy.id,raiders:a.picks.slice()}))return 'play'}
 }
}

// One report, with separate controls: a scroll or an appeal never advances a turn.
export function actionLayout(phone,appeals){
 const [x,y,w,h]=canvas.safeArea, width=Math.min(520,w-16), left=x+(w-width)/2
 const bottom=y+h-(phone&&!appeals?75:8), pitch=Math.min(49,Math.floor((bottom-y)*.15))
 const start=bottom-(appeals?3:2)*pitch
 const row=(n,dx=0,dw=1)=>`position:absolute;left:${left+dx*width}px;top:${start+n*pitch}px;width:${width*dw-2}px;height:${pitch-4}px;z-index:35;display:flex;align-items:center;justify-content:center;white-space:normal;line-height:1.1;text-align:center;padding:2px;pointer-events:auto;font-weight:bold;font-size:${width<350||pitch<40?11:13}px;color:#ffe19c;`
 const top=Math.min(start-70,y+(h<485?9:54)),height=Math.max(60,start-top-8)
 return {row,report:`position:absolute;left:${left}px;top:${top}px;width:${width}px;max-height:${height}px;overflow-y:auto;white-space:pre-line;text-align:center;pointer-events:auto;padding:13px 9px;font-size:${phone?14:17}px;line-height:1.42;color:#ffebc9;`}
}
function filters(d,b,el,click,back){
 const [l,t,W,H]=canvas.safeArea,w=Math.min(478,W-18),h=Math.min(640,H-16),x=l+(W-w)/2,y=t+(H-h)/2
 const p=d.prefs??={off:[],extras:true},tab=d.group||0,pg=d.fpage||0,keys=sections[tab],count=b.expanded?6:2
 const step=Math.max(1,Math.min(8,Math.floor((h-212)/47))),pages=Math.ceil(keys.length/step),rh=(h-202)/step
 function button(id,label,a,c,v,z,active=false,on=true){
 const hit=el('register_scenarioPick'+id,label,`left:${x+a}px;top:${y+c}px;width:${v}px;height:${z}px;display:flex;align-items:center;justify-content:center;font-size:13px;line-height:1.1;white-space:pre-line;color:${active?'#ffdfa1':'#c5d6e9'};background:${active?'#493121':'#121728'};border:1px solid ${active?'#bf9157':'#574939'};`,on);if(hit&&on){click();return true}}
 button('bg','',-4,-4,w+8,h+8,false,false)
 button('h','INCOMING ORDERS   /   NEW CAMPAIGNS',0,0,w,32,true,false)
 if(b.expanded&&button('all','ALL EXTRAS   ·   '+(p.extras?'ENABLED':'DISABLED'),0,35,w,37,p.extras)){p.extras=!p.extras;return}
 const names=['XR raids','XR battles','Extra raids','Extra battles','Variants','Practice']
 for(let i=0;i<count;i++)if(button('t'+i,names[i],i%3*w/3,75+32*Math.floor(i/3),w/3-2,30,i===tab)){d.group=i;d.fpage=0;return}
 const muted=tab>=2&&tab<=4&&!p.extras
 for(const [i,k] of keys.slice(pg*step,(pg+1)*step).entries()){
 const enabled=!p.off.includes(k),last=tab<2&&enabled&&keys.filter(a=>!p.off.includes(a)).length===1
 const label=(last?'KEEP ONE':muted?'PAUSED':enabled?'✓':'OFF')+'   ·   '+(k==='fan30006'?'Blockade Run · BBGM':b.scenarioName(k))
 if(button('k'+tab+'_'+k+(last||muted?'locked':'open'),label,0,140+i*rh,w,rh-3,enabled&&!muted,!last&&!muted)){
 p.off=enabled?[...p.off,k]:p.off.filter(a=>a!==k);return}
 }
 if(pages>1&&button('next',`${pg+1} / ${pages}   NEXT ›`,0,h-58,w*.39,39)){d.fpage=(pg+1)%pages;return}
 if(back||button('ok','DONE   ·   '+p.off.length+' OFF',pages>1?w*.4:0,h-58,pages>1?w*.6:w,39,true)){d.filters=false;d.reviewed=true}
 button('note',tab===4?'Variants need their original mission enabled':'Required chapters and base hunts stay fixed',0,h-18,w,18,false,false)
}
