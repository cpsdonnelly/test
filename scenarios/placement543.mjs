// Blueprint only. Do not infer a tie winner, deployment choice or reserve roll.
export function planner(r,zones){
 const need=v=>{if(!v)throw Error('invalid setup '+r.id)}
 const sides=['a','d'],edge=['top','bottom','left','right','nw','ne','sw','se'];
 const order=r.order?.deploy||[];if(order.length)need(order.length===2&&new Set(order).size===2&&order.every(k=>sides.includes(k)))
 if(r.order?.first)need([...sides,'roll','choice'].includes(r.order.first));if(r.tie)need([...sides,'draw'].includes(r.tie));
 const [w,h]=r.table;
 function place(side,x,y,facing,other=[]){
  need(sides.includes(side));if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>w||y<0||y>h)return false
  const rule=r.sides[side];if(rule.facing!=null&&rule.facing!==facing)return false
  if(rule.clearance!=null){need(Number.isFinite(rule.clearance)&&rule.clearance>=0);if(other.some(t=>Math.hypot(t.x-x,t.y-y)<rule.clearance))return false}
  return rule.anywhere===true||zones.some(z=>z.op===(side==='d'?'b':'a')&&x>=z.x&&x<=z.x+z.w&&y>=z.y&&y<=z.y+z.h)
 }
 const entries=r.entries||[];for(const e of entries){need(sides.includes(e.side)&&edge.includes(e.edge)&&Number.isInteger(e.turn)&&e.turn>0);if(e.need!=null)need(Number.isInteger(e.need)&&e.need>=2&&e.need<=6)}
 function arrivals(side,turn,roll,used=[]){return entries.filter(e=>e.side===side&&!used.includes(e.id)&&(e.need?turn>=e.turn&&Number.isInteger(roll)&&roll>=e.need&&roll<=6:turn===e.turn))}
 function result(vp){need(Number.isFinite(vp.a)&&Number.isFinite(vp.d));return vp.a===vp.d?r.tie??null:vp.a>vp.d?'a':'d'}
 return {place,arrivals,result,order,first:r.order?.first??null}
}
