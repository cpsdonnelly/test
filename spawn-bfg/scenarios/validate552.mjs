// Review records: reject unsupported instructions before simulating, even with no targets present.
export function validate552(r){
 const need=(ok,key)=>{if(!ok)throw Error(`${r.id}: invalid ${key}`)}
 const side=s=>s==='a'||s==='d',positive=n=>Number.isInteger(n)&&n>0
 need(r.turns==null||Number.isInteger(r.turns)&&r.turns>=0,'turn count')
 if(r.agreeEqual)need(r.reviewOnly===true&&r.sides.a.points===null&&r.sides.d.points===null&&r.code_rules?.includes('agreeOnEqualPoints'),'unresolved equal fleet size')
 else for(const k of ['a','d'])need(Number.isFinite(r.sides[k].points)&&r.sides[k].points>=0,'points')
 for(const o of r.objectives){
  need(side(o.side),'side');need((typeof o.vp==='number'&&Number.isFinite(o.vp)&&o.vp>=0)||(typeof o.vp==='string'&&/^(?:x\d+(?:\.\d+)?|\d+(?:\.\d+)?%?)$/.test(o.vp)),'score')
  if(o.kind==='exit')need(['top','bottom','left','right','opposite'].includes(o.edge),'exit edge')
  if(o.crippledVP!=null)need(o.kind==='exit'&&typeof o.crippledVP==='string'&&/^\d+(?:\.\d+)?%$/.test(o.crippledVP),'crippled score')
  if(o.kind==='survive')need(positive(o.until),'survival turn')
  if(o.kind==='hold')need([o.x,o.y,o.radius].every(Number.isFinite)&&o.x>=0&&o.y>=0&&o.x<=r.table[0]&&o.y<=r.table[1]&&o.radius>=0,'hold point')
 }
 const ids=new Set;for(const e of r.entries||[]){need(e.id&&!ids.has(e.id),'entry id');ids.add(e.id)}
 for(const s of r.special||[])need(/^(?:reserves:[ad]:turn[1-9]\d*:(?:left|right|top|bottom|nw|ne|se|sw)|alert:[ad]:-\d+Ld:d6|(?:noOrders|unloaded):[ad])$/.test(s),'special '+s)
}
