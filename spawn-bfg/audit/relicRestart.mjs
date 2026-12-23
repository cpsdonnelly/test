import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','deployPhase'])
const original=Math.random
for(const first of [0,1]){
 a.newGame();const g=Object.assign(a.G,{scen:'fan90016',auto:true,atk:first,units:[],ships:[],terrain:[],relicNumber:4,relicWrecks:[-6,0,6].flatMap(x=>[-3,3].map(z=>({x,z})))})
 const old=JSON.stringify(g.relicWrecks),placements=[],end=new Error('first turn roll reached');let resets=0,seed=19
 const rolls=first?[.01,.99]:[.99,.01];Math.random=()=>rolls.shift()??((seed=seed*16807%2147483647)/2147483647)
 function add(team,x,z,placed){const u={team,ships:[],pts:100};Object.defineProperty(u,'placed',{get(){return placed},set(v){if(v)placements.push(team);else if(placed)resets++;placed=v}});const s={team,unit:u,base:.16,hp:2,off:!placed,x,z,crit:{},tag:{}};u.ships.push(s);g.units.push(u);g.ships.push(s)}
 for(const x of [-8,0,8])for(const z of [-4,4])add(1-first,x,z,true)
 add(first,0,0,false);add(first,0,0,false)
 let dep;Object.defineProperty(g,'dep',{configurable:true,get(){return dep},set(d){dep=new Proxy(d,{set(t,k,v){if(k==='step'&&v==='first')throw end;t[k]=v;return true}})}})
 try{await a.deployPhase()}catch(e){if(e!==end)throw e}
 assert.equal(resets,6);assert.deepEqual(placements,[first,1-first,first,...Array(5).fill(1-first)])
 assert.equal(JSON.stringify(g.relicWrecks),old);assert.equal(g.relicNumber,4)
 for(const s of g.ships){assert(!s.off);for(const q of g.ships)if(q.team!==s.team)assert(Math.hypot(s.x-q.x,s.z-q.z)>=6)}
 console.log('restart passed, first:',first)
}
Math.random=original
