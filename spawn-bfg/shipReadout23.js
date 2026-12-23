// Compact changes notation, not visibility. Solo passes already adjudicated system
// rows (including arc, power, criticals and concealed systems) from Full.
const orders={lock:'Lock On',brace:'Brace for Impact',aaf:'All Ahead Full',ctnh:'Come to New Heading',retros:'Burn Retros',reload:'Reload Ordnance'}
function current(s){
 const key=s.braced||s.brace54?'brace':s.lock54?'lock':s.boost?'aaf':s.heading257?'ctnh':s.retros?'retros':s.didReload?'reload':s.order
 return orders[key]||key||''
}
const arc={front:'F',rear:'Aft',left:'P',right:'S'}
function duelLine(s,w){
 const side=w.mount||({front:'prow',left:'port',right:'starboard'})[w.arc]
 const hit=side&&s[side]>0
 const status=hit?' · DAMAGED':w.loaded===false?' · needs reload':''
 const arcs=w.bays?'360°':(w.arcs||[w.arc]).filter(Boolean).join('/')
 const range=w.range?`${w.min?w.min+'–':''}${w.range}cm `:w.torp?`${w.speed||30}cm `:''
 const value=w.fp?'FP'+w.fp:w.lance?'lance '+w.lance:w.torp?'S'+w.torp:w.bays?w.bays+' squadrons':''
 return `${w.fired||hit||w.loaded===false?'✕':'▸'} ${w.name||w.type||'Battery'}: ${value} · ${range}${arcs}${status}`
}
function gunRows(s,labels){
 const port=[],stbd=[],rest=[]
 for(let i=0;i<s.weapons.length;i++){
  const w=s.weapons[i],raw=labels?labels[i]:duelLine(s,w)
  if(!w.name||!raw.slice(2).startsWith(w.name+': ')){rest.push(raw);continue}
  const ready=raw.startsWith('▸'),fire=w.fired?' · Fired':ready?'':raw.includes('DAMAGED')||raw.includes('needs reload')?'':' · ✕'
  let name=w.name.replace(/ \(\d+cm\)$/i,''),info=raw.slice(4+w.name.length).trim()
  const arcs=w.arcs||[w.arc],dir=arcs.length===1?arcs[0]:null
  const left=dir==='left'&&/^Port /i.test(name),right=dir==='right'&&/^Starboard /i.test(name)
  const side=!w.bays&&!w.torp&&!w.nova&&(left||right)
  if(side)name=name.replace(/^(Port|Starboard) /i,'')
  name=name.replace(/\b(?:weapons? )?batter(?:y|ies)\b/i,'WB').replace(/\btorpedoes\b/i,'Torps').replace(/\bstarboard\b/i,'Stbd').replace(/^lances$/i,'Lances')
  if(/\blances?$/i.test(name))info=info.replace(/^lance /,'')
  info=info.replace(/(\dcm) ((?:front|left|right|rear)(?:\/(?:front|left|right|rear))*)\b/g,(_,r,a)=>{
   if(side&&a===dir||a==='front'&&/^Prow /i.test(name))return r
   return r+' '+a.split('/').map(v=>arc[v]).join('/')
  }).replace('all round','360°').replace(' squadrons',' sq').replace('needs reload','Reload').replace(' · template, D6 on the hole',' · D6 centre')
  if(w.torp&&dir==='front'&&/^Prow /i.test(name))info=info.replace(' · front','')
  if(w.fpNear)info+=` · FP${w.fpNear} <15cm`
  const state=(w.torp||w.bays||w.nova)&&ready&&!w.fired?' · Ready':fire
  const row=(name+' '+info+state).replace(/ +· /g,' · ').trim()
  if(side)(left?port:stbd).push(row);else rest.push(row)
 }
 const out=[]
 if(port.length&&port.length===stbd.length&&port.every((v,i)=>v===stbd[i]))out.push('Port & Stbd · each side',...port)
 else {for(const line of port)out.push('Port '+line);for(const line of stbd)out.push('Stbd '+line)}
 return out.concat(rest)
}
export function brief23(s,shields,prow,turrets,leadership,info={}){
 const hull=s.maxHp??s.max,arm=s.armor??prow,aft=s.armorRear
 const plates=aft!=null&&aft!==arm?[prow,arm,aft]:prow!==arm?[prow,arm]:[arm]
 const order=current(s),ld=leadership==null?'':' · Ld '+leadership
 const motion=s.free?'any direction':(s.turn??45)+'°'
 const lines=[`Hull ${s.hp}/${hull} · Sh ${shields}/${s.shields||0} · Tur ${turrets}/${s.turrets||0}`,
 `Arm ${plates.join('+/')}+ · ${info.speed??s.speed}cm · ${motion}${ld}${order?' · '+order:''}`]
 if(info.half)lines.push('Guns halved')
 return lines.concat(gunRows(s,info.weapons),info.extra||[]).join('\n')
}
export const option23=mini=>mini?'STATS  ·  COMPACT':'STATS  ·  FULL'
export const switch23=mini=>mini?'SHOW FULL':'SHOW COMPACT'
