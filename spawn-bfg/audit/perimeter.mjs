import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame(['finish','vp','winName'],{simulation:true})
let n=0
for(const atk of [0,1])for(const size of [3,4])for(let dead=0;dead<=size;dead++)for(const mode of ['held','lost','empty','drift','tow','cargo','ld','destroyedCargo']){
 const units=[],ships=[]
 function unit(team,escort,hps){const u={team,escort,ships:[]};units.push(u);for(const hp of hps){const s={unit:u,team,escort,hp,maxHp:escort?1:8,dead:hp===0,pts:500,cls:escort?'cobra':'lunar',weapons:[]};ships.push(s);u.ships.push(s)}return u.ships[0]}
 const s=unit(atk,false,[mode==='destroyedCargo'?0:4]);s.tech33=3;s.edge33=['cargo','destroyedCargo'].includes(mode);s.off=s.disengaged=s.edge33||mode==='ld'
 unit(1-atk,true,Array.from({length:size},(_,i)=>+(i>=dead)))
 unit(1-atk,false,[8,0,4])
 const g={scen:'fan90006',units,ships,atk,phase:'end',turn:6,auto:true,cmd:[{},{}],lists:['gothic','incursion'],list:'gothic',foe:'incursion',blasts:[],terrain:[],waves:[],log:[],pings1152:[],practice385:true,perimeter33:{destroyed:mode==='lost',exhausted:mode==='empty',off:['drift','tow'].includes(mode),towedOff:mode==='tow'}}
 a.setup(g);const A=3+(dead===size?2:dead>=size/2?1:0)+(mode==='cargo'?3:mode==='tow'?4:0),D=(s.dead?2:1)+(['lost','empty','drift','tow'].includes(mode)?0:2)
 assert.deepEqual([a.vp(atk),a.vp(1-atk)],[A,D]);a.finish(false);assert.equal(g.result,A===D?'STALEMATE':a.winName(A>D?atk:1-atk)+' WINS');assert.match(g.resultSub,/tech/);n++
}
console.log(n,'Perimeter settlements passed')
