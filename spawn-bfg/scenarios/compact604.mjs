// Review only: preserve source sheets, never apply this projection twice.
export function compact604(r){
 if(!r.reviewOnly||r.approved!==false||r.table.join()!= '180,120'||!r.rulings?.includes('Claude ruling R-1'))throw Error('expected tagged booklet draft')
 const out=structuredClone(r),scale=v=>v*2/3
 out.table=[120,80];out.map=r.map.map(line=>{const [op,...a]=line.split(' '),n={a:4,b:4,r:4,h:4,v:3,l:3,o:2,p:2}[op];if(!n)throw Error('needs geometry review');return [op,...a.map((x,i)=>i<n?scale(Number(x)):x)].join(' ')})
 if(out.convoy)out.convoy.clearance=scale(r.convoy.clearance)
 if(out.sheet===195)out.reserve.perTurn=scale(r.reserve.perTurn)
 if(out.contactsRule)out.contactsRule.margin=scale(r.contactsRule.margin)
 out.stated=(r.compactDimensions||[]).map(scale)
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
