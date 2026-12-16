import {resolved665} from './resolve665.mjs'
import {conditions652} from './conditions652.mjs'
import {ledger647} from './ledger647.mjs'
import {geometry632} from './geometry632.mjs'
import {bonus627} from './bonus627.mjs'
import {points624} from './points624.mjs'
import {campaign623,reinforcement623} from './campaign623.mjs'
import {end622} from './end622.mjs'
import {dark621,darkEvents} from './dark621.mjs'
import {convoy620} from './convoy620.mjs'
import {svg,parse} from '../atlas/draw.mjs'
// Rehearsal only. Manual clauses require the actual table decision; do not assign a generic VP winner.
export function folio619(r){
 if(!r.reviewOnly||r.approved||!r.sourceRules)throw Error('not a review folio')
 const map=parse(r.map), zones=map.filter(m=>m.op==='a'||m.op==='b'),s=r.sourceRules
 function place(side,x,y){if(r.illustrationOnly||!zones.length)return null;return zones.some(({op,n:[a,b,w,h]})=>op===(side==='d'?'b':'a')&&x>=a&&x<=a+w&&y>=b&&y<=b+h)}
 const book=convoy620(r),hooks=r.code_rules,preview=r.map.length?svg({sheet:r.sheet,frame:r.table,drawing:r.map},r.title,r.stated):null
 return {...geometry632(r.sheet),reveal:[125,127].includes(r.sheet)?(turn,enemy,roll,other=0)=>turn>=2&&reinforcement623(turn,enemy,r.sheet===127?0:other,roll):null,campaign:(result,facts)=>campaign623(r.sheet,result,facts),manual:true,brief:s,preview,diagram:r.diagram,zones,place,turns:r.turns??null,hooks,...book,session(){
 const events=[],scores={a:0,d:0},state={};let winner=null
 function apply(action){if(winner||r.blocked)throw Error(r.blocked||'resolved');const {facts={},points={},end=false}=action
  for(const k of ['a','d'])if(!Number.isFinite(points[k]??0))throw Error('invalid points')
  const next={a:scores.a+(points.a??0),d:scores.d+(points.d??0)},x=darkEvents(r.sheet,{...state,...facts,...next,end},action.event);const result=book.outcome?(end||['race','hulks','gauntlet'].includes(r.mode)?book.outcome(x):null):decision(r.inherited||r.sheet,x)
  Object.assign(scores,next);Object.assign(state,x);winner=result?.winner??result;events.push({action,scores:{...scores},winner});return {scores:{...scores},winner,manual:end&&!winner?s['Victory conditions']:null}}
 return {apply,events}
 }}
}
function decision(i,x){
 if(!resolved665(i,x))return null
 const win=(a,d)=>a&&d?'draw':a?'a':d?'d':null,compare=(a,b)=>a===b?'draw':a>b?'a':'d'
 if(i>=136&&i<=153)return dark621(i,x)
 switch(i){
 case 3:return x.end&&x.total?x.escaped*2>=x.total?'chaos':'imperial':null
 case 7:return x.end&&Number.isFinite(x.attackerCargo)&&Number.isFinite(x.defenderCargo)?compare(x.attackerCargo,x.defenderCargo):null
 case 31:return x.turn===6&&x.end?x.onTable&&x.undamaged&&x.destroyedAsteroids>0?'win':'loss':null
 case 44:return x.end?x.holder??'draw':null
 case 80:if(x.objectiveActive&&x.noImperialWarships&&!x.escaped)return 'tau';return x.end?x.escaped>=5?'imperial':x.escaped>=3?'draw':'tau':null
 case 115:if(x.boarded&&x.solbladeLost&&x.hiveKilled)return 'draw';return x.solbladeLost?'tyranid':x.boarded?x.boardingCritical||x.hiveKilled?'solblade':'tyranid':null
 case 131:return x.end?x.escaped?x.intelligence?'draw':x.subplots===2?'a:heroic':'a:marginal':!x.intelligence?'d:marginal':x.vendetta?'d:heroic':'draw':null
 case 133:return x.end&&Number.isFinite(x.defenderNet)?x.defenderNet>=2000?'d':'a':null
 case 134:return x.endPhase?win(x.a-x.d>=8,x.d-x.a>=8):null

 case 4:case 8:case 14:case 34:case 43:case 46:case 58:case 64:case 66:case 76:case 101:case 135:case 169:return x.end?compare(x.a,x.d):null
 default:return end622(i,x)??points624(i,x)??bonus627(i,x)??ledger647(i,x)??conditions652(i,x)
 }
}
