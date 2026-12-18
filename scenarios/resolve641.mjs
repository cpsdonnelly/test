// Explicit final results for booklet originals. Caller supplies the original's observations.
export function settle641(r,review,x){
 const h=review.special
 switch(r.sheet){
 case 185:return h.result(x.units,x.turn,{a:x.a,d:x.d}).winner
 case 187:return h.passage(x.roll,x.y,x.turn,x.ships).winner
 case 186:return h.subplots575(x).winner
 case 189:return h.result(x)
 case 190:case 188:return x.a===x.d?'draw':x.a>x.d?'a':'d'
 case 195:{const a=x.a+h.bonus(x.events);return a===x.d?'draw':a>x.d?'a':'d'}
 case 193:return review.model.outcome({units:x.units,end:true}).winner
 case 192:{const o=h.objective();for(const e of x.landings)o.score(e);return o.result().band}
 case 202:return h.winner(x.dead,x.withdrawn,x.turn)
 case 205:return h.result(x.turn,x.gone)
 case 197:case 198:case 199:case 200:case 201:{const diff=x.a-x.d+(x.adjustA??0)-(x.adjustD??0);return diff>0?'a':diff<0?'d':'draw'}
 default:return null
 }
}
