// Tactica Voidis 89–90. Review only; caller supplies explicit unit role, landing and full-turn eligibility.
export function land577(r){if(!r.land)return {};const p=r.land,need=v=>{if(!v)throw Error('invalid landing input')};need(r.reviewOnly&&r.code_rules.includes('landingCriteria'))
 const die=d=>{need(Number.isInteger(d)&&d>=1&&d<=6);return d}
 function transports(table,d){const type=p.rolls[table]?.[die(d)-1];need(type);return type}
 function defender(d){return die(d)<5?{contact:d,turn:2,arc:180}:{options:[5,6],turn:2,arc:90}}
 function objective(){let total=0;const used=new Set,awarded=new Set
  return {score({id,kind,turn,distance,quiet,landed,crippled}){
    need(id&&Object.hasOwn(p.rows,kind)&&Number.isInteger(turn)&&turn>0&&Number.isFinite(distance)&&distance>=0&&[quiet,landed,crippled].every(v=>typeof v==='boolean'))
    const group=kind==='landa'||kind==='rok',key=kind+(landed&&group?'Landed':''),row=p.rows[key],stamp=JSON.stringify([id,turn]);if(!quiet||used.has(id)||awarded.has(stamp)||distance>p.range||row.landed&&!landed)return 0
    const n=crippled?row.crippled??row.ap:row.ap;total+=n;awarded.add(stamp);if(row.once)used.add(id);return n
  },result(){return {total,band:total>10?null:total===10?'attacker':total>=6?'attacker marginal':total>=2?'defender marginal':'defender'}}}
 }
 return {landing:{objective,transports,defender}}
}
