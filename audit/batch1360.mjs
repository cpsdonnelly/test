import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame(['newGame','G','wake136','held','grounded','shieldsNow','turrets236','status1360','canOrder']);globalThis.bfgBench={left:true}
for(const atk of [0,1]){
 a.newGame();const g=a.G;Object.assign(g,{scen:'fan50202',atk,auto:true,turn:1,ships:[],units:[],terrain:[],blasts:[]});
 for(let j=0;j<2;j++){const u={team:1-atk,name:'Group '+j,ships:[]};g.units.push(u);for(let i=0;i<2;i++){const s={unit:u,team:u.team,standby136:true,escort:true,cls:'sword',name:'Sword',ld:8,bridge:0,hp:1,maxHp:1,crit:{},shields:1,turrets:2,x:i,z:j,base:.16,ups:[],weapons:[]};u.ships.push(s);g.ships.push(s);assert(a.held(s)&&a.grounded(s)&&!a.canOrder(s));assert.equal(a.shieldsNow(s),1);assert.equal(a.turrets236(s),2)}}
 let rolls=0;Math.random=()=>rolls++<2?.99:0;await a.wake136();for(const [i,s] of g.ships.entries()){assert.equal(a.status1360(s),i<2?'STANDBY':'ALERT · NO ORDERS');assert(!a.canOrder(s));assert.equal(!!a.held(s),i<2);assert.equal(!!a.grounded(s),i<2)}
 g.turn++;await a.wake136();for(const [i,s] of g.ships.entries()){assert.equal(a.status1360(s),i<2?'ALERT · NO ORDERS':'');assert.equal(!!a.canOrder(s),i>=2)}
}console.log('both seats: independent standby groups, defence functions, action gates, order expiry')
