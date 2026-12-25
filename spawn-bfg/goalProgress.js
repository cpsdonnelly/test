/* How far each side has got toward the mission's own goal, for the search to compare positions.
   The verdict (judge93) only says who would win if the battle stopped now, so saving three cargo
   ships of five looked the same as saving none. This fills in the steps between.
   1 = a whole win for the attacker, -1 for the defender. These are AI weights, not mission rules. */
import {lachlonProgress} from './lachlon.js'
import {executionProgress} from './executionHour.js'
import {towProgress} from './hulkTow.js'
import {norduunProgress} from './norduun.js'
import {mawProgress} from './mawBlockade.js'
import {arcianrProgress} from './arcianr.js'
import {marksProgress} from './marked.js'
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v))
const gone=s=>s.dead||s.hulk||s.disengaged||s.off
const hull=s=>s.maxHp?clamp(s.hp/s.maxHp,0,1):0

/* `standing`: the last fleet on the table wins, so any cargo aboard is beside the point. */
/* Hulls that have to leave the table: 1 once safe, 0 once lost, in between by hull and distance run. */
export function passage(s,travel){
 if(s.escaped&&!s.dead)return 1
 if(s.unit?.reserve||s.unit?.late372)return .25
 if(gone(s))return 0
 return (.25+.5*clamp(travel(s)??0,0,1))*hull(s)
}
function cargo(g,atk,rule,travel){
 const ships=g.ships.filter(s=>s.freight683||s.transport&&travel(s)!=null)
 if(!ships.length)return 0
 const need=rule?.need??(rule?.percent?Math.ceil(ships.length*rule.percent/100):ships.length)
 const value=Math.min(1,ships.reduce((n,s)=>n+passage(s,travel),0)/Math.max(1,need))
 return ships[0].team===atk?value:-value
}
/* One marked ship (or a few) whose escape decides the mission. */
function couriers(g,atk,marker,travel){
 const ships=g.ships.filter(s=>s.quest||s.captured||marker&&s[marker])
 if(!ships.length)return 0
 const value=ships.reduce((n,s)=>n+passage(s,travel),0)/ships.length
 return ships[0].team===atk?value:-value
}
function killer(g){
 const s=g.pk
 if(!s)return 0
 if(g.machDown)return 1
 const half=s.maxHp/2,harm=gone(s)&&!s.unit?.reserve?1:clamp((s.maxHp-s.hp)/half,0,1)
 return .6*(s.charging||0)/3-.6*harm
}
function doomedHulk(g){
 const s=g.ships.find(q=>q.doomHulk)
 if(!s)return 0
 if(s.low)return 1
 if(gone(s))return -1
 const near=g.lop?1-Math.hypot(s.x-g.lop.x,s.z-g.lop.z)/12:0
 return .5*clamp(near,0,1)-.5*(1-hull(s))
}
function bastion(g){const s=g.ships.find(q=>q.bastion);return s?s.dead?1:1-hull(s):0}

/* Line Breaker: every platform gone and one capital ship through. */
function breach(g,atk){
 const walls=g.ships.filter(s=>s.unit?.barrier58)
 if(!walls.length)return 0
 const down=walls.reduce((n,s)=>n+(s.dead?1:.5*(1-hull(s))),0)/walls.length
 const best=Math.max(0,...g.ships.filter(s=>s.team===atk&&!s.escort).map(s=>passage(s,q=>(1+(atk?1:-1)*q.z/6)/2)))
 return .7*down+.3*best
}
/* Blockade Run and its relatives: the share of the fleet, by value, that gets through. */
function runners(g,atk,runs,value,travel){
 const ships=g.ships.filter(runs)
 if(!ships.length)return 0
 const all=ships.reduce((n,s)=>n+value(s),0)
 const through=ships.reduce((n,s)=>n+value(s)*passage(s,travel),0)/Math.max(1,all)
 return ships[0].team===atk?through:-through
}

const arcianrPart=(g,atk)=>g.ships.some(s=>s.aspiration)?arcianrProgress(g.ships,atk,g.ap||0):0
const killWorld=g=>{const k=g.ships.find(s=>s.worldKiller);return k?executionProgress(g.ships,k,!!k.spent129):0}
export function goalProgress(g,atk,{travel,way,runs,value,delivery,standing,marker,assault,assaultGoal,strikeGoal,beaconGoal,dock}){
 let v=(standing?0:cargo(g,atk,delivery,travel))+couriers(g,atk,marker,travel)+breach(g,atk)+runners(g,atk,runs,value,way)+killer(g)+doomedHulk(g)+bastion(g)+lachlonProgress(g.ships,atk)+killWorld(g)+arcianrPart(g,atk)+mawProgress(g.ships,g.mawMines)+norduunProgress(g.ships)+towProgress(g.ships)+marksProgress(g.ships,atk)
 if(assault)v+=Math.min(1,(g.ap||0)/assaultGoal)
 if(g.strike75)v+=Math.min(1,(g.bp75||0)/strikeGoal)
 if(g.relay67?.points)v+=(g.relay67.points[atk]-g.relay67.points[1-atk])/beaconGoal
 // The shipyards fall only when every yard and a quarter of the reserves are gone.
 if(dock?.need)v+=(dock.stations+dock.dock+dock.inner)/7*.75+.25*Math.min(1,dock.lost/dock.need)
 return clamp(v,-1.5,1.5)
}
