// Review only: preserve source sheets, never apply this adapter twice.
export function printed608(r){
 if(r.printed608||!r.reviewOnly||r.approved!==false||r.table.join()!= '180,120'||!r.rulings?.includes('Claude ruling R-1'))throw Error('expected tagged booklet draft')
 const out=structuredClone(r)
 out.printed608=true
 if(out.sheet===188)out.equalLimit=limit=>{if(!Number.isInteger(limit)||limit<=0)throw Error('points');return {a:limit,d:limit}}
 return out
}
// Claude ruling R-6: post 25% when the reinforcement enters. Subsequent events cannot retract this award.
export function bait604(r,events){
 if(r.sheet!==195||!r.rulings.includes('Claude ruling R-6'))throw Error('not bait')
 const credited=new Set();let a=0
 for(const e of events)if(e.kind==='reinforcement'&&!credited.has(e.id)){
 if(!e.id||!Number.isFinite(e.points)||e.points<0)throw Error('invalid reinforcement');credited.add(e.id);a+=e.points/4
 }
 return a
}
