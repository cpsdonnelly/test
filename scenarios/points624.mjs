// Adjustments to normal VP or exclusive scoring where the printed sheet replaces normal VP.
export function points624(n,x){
 const cmp=(a,d)=>a===d?'draw':a>d?'a':'d'
 switch(n){
 case 40:case 41:{if(!x.end||!x.convoy)return null;let a=0,d=0;for(const s of x.convoy){if(n===40&&!s.transport)continue;const cost=n===40?s.cargoCost:s.cost;if(!Number.isFinite(cost))throw Error('missing cargo value');if(s.dead||n===40&&s.disengaged)a+=cost;else if(s.opposite)d+=cost}return cmp(a,d)}
 case 91:return x.end&&x.merchants?cmp(x.a,x.d+x.merchants.reduce((v,m)=>v+(m.disengaged?(m.crippled?75:150):0),0)):null
 case 109:return x.destroyed?'eldar:total':x.opposite?x.crippled?'eldar:marginal':'tau':null
 case 125:case 127:case 129:return x.end?cmp(x.a,x.d):null
 case 132:return x.end&&Number.isFinite(x.fieldA+x.fieldD)?cmp(x.a-x.fieldA,x.d-x.fieldD):null
 case 159:{if(!x.end||!Number.isFinite(x.reached))return null;const assault=Math.floor(x.reached/100);return assault<8?'success':assault<15?'partial':assault<=20?'overrun':null}
 case 175:return x.escapeEdge?'eldar':null
 default:return null
 }
}
