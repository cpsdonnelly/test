// Explicit event facts from source-specific phase controllers. Unresolved is not a draw.
export function conditions652(n,x){
 const compare=(a,d)=>Number.isFinite(a+d)?a===d?'draw':a>d?'a':'d':null
 switch(n){
 case 36:return x.rolledWinner??null
 case 63:return x.taskaEscaped?'taska':x.orkFleetDestroyed?'tau':x.ecfDestroyed?'ork':null
 case 83:return x.hulkADead&&x.hulkDDead?'draw':x.hulkADead?'d':x.hulkDDead?'a':null
 case 89:return x.end?compare(x.a+x.tauOffCost*.25,x.d):null
 case 118:return x.wiped?'d':x.identified===1&&x.escapedGroup?'a':x.identified===1&&x.escapedEscort||x.identified>=.5&&x.escapedGroup?'a:marginal':null
 case 120:return x.cruisersLost===2||x.attalidLostWithoutTeleport?'a':x.routed&&x.attalidAboard?'d':null
 case 161:return x.attackersGone?'d':null
 case 28:return x.end&&x.opposite&&x.kills>0?'a':null
 case 85:return x.end?compare(x.a+2*x.rebelEscapeValue,x.d):null
 case 160:case 178:case 179:case 180:case 182:case 128:return x.baseWinner??null
 default:return null
 }
}
export function gate652(gate,units,eldar){
 const live=units.filter(u=>!u.dead&&!u.off&&!u.reserve),near=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)<=10
 const bonus=side=>{if(gate.destroyed)return side!==eldar&&gate.by===side?200:0
 const controls=t=>live.some(s=>s.side===t&&s.capital&&near(s,gate)&&!live.some(q=>q.side!==t&&near(q,s)))
 return (side===eldar?!controls(side==='a'?'d':'a'):controls(side))?300:0}
 return {gateA:bonus('a'),gateD:bonus('d')}
}
