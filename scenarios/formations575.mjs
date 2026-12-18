// BBGM 46 and 53. Map shades in the matrix are verbatim; no assignment of the arrow colours.
const matrix={sphere:{sphere:['B'],wedge:['A:grey','C:grey'],cross:['A:grey','D:grey']},wedge:{sphere:['A:white','C:white'],wedge:['D:grey','D:white'],cross:['B']},cross:{sphere:['A:white','D:white'],wedge:['B'],cross:['B']}}
const need=x=>{if(!x)throw Error('incomplete formation decision')}
export function matchup(a,d,participants){
 need(Object.hasOwn(matrix,a)&&Object.hasOwn(matrix,d));const choices=matrix[a][d].slice();if(choices.length===1)return {choices}
 need(participants?.length===2);for(const p of participants)need(Number.isInteger(p.die)&&p.die>=1&&p.die<=6&&[p.fastest,p.command,p.escorts].every(v=>Number.isFinite(v)&&v>=0))
 const scores=participants.map((p,i)=>p.die+['fastest','command','escorts'].filter(k=>p[k]>participants[1-i][k]).length)
 return {choices,scores,choiceBy:scores[0]===scores[1]?null:scores[0]>scores[1]?'a':'d'}
}
export function subplots575({a,d}){
 const n=(s,t)=>{need([s.done,s.requiresWin].every(v=>Number.isInteger(v)&&v>=0)&&Number.isFinite(s.vp));return s.done+(s.vp>t.vp?s.requiresWin:0)}
 const x=n(a,d),y=n(d,a);return {a:x,d:y,winner:x===y?'draw':x>y?'a':'d'}
}
export function chanceExit575(turn){need(Number.isInteger(turn)&&turn>0);return {ld:turn>3,offTableDestroyed:turn<=3}}
// Only the printed dimensions are labelled. These frames use a sample 180 x 120 cm mat.
export const plates575={
 A:['a 60 0 60 30 -','b 0 0 30 120 -','b 150 0 30 120 -','b 30 90 120 30 -','h 75 8 75 22','h 105 8 105 22','h 75 112 75 98','h 105 112 105 98','h 6 69 24 51','h 174 69 156 51'],
 B:[0,90].flatMap(y=>[[0,67.5],[67.5,45],[112.5,67.5]].flatMap(([x,w])=>{const m=x+w/2,d=y?-10:10;return [`${y?'b':'a'} ${x} ${y} ${w} 30 -`,`h ${m-d} ${y+15} ${m+d} ${y+15}`]})),
 C:['b 0 0 30 120 -','b 150 0 30 120 -','a 60 0 60 45 -','h 15 68 15 52','h 165 68 165 52','h 75 12 75 30','h 105 12 105 30'],
 D:['a 45 0 90 30 -','h 75 8 75 22','h 105 8 105 22',...[0,60,120].flatMap(x=>[`b ${x} 90 60 30 -`,`h ${x+30} 112 ${x+30} 98`])]
}
