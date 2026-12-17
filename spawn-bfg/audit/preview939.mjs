import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
for(const flight of [false,true]){
 globalThis.bfgBench={};const a=await loadGame('newGame G musterUnit placeUnit step385 bears waveGoal craftName'.split(' '));a.newGame();delete globalThis.bfgBench
 const g=a.G;Object.assign(g,{ships:[],units:[],fleets:[],cmd:[null,null],phase:'shoot',actor:0,atk:0,auto:false,scen:'fleet',practice385:true,busy:false,turn:1,mode:0,terrain:[],blasts:[],waves:[],mines:[],salvos:[],failed:[false,false]});for(let t=0;t<2;t++){const f={list:t?'incursion':'gothic',units:[{name:'Test',ships:[[t?'murder':flight?'dictator':'lunar','Test'+t]]}]};g.fleets.push(f);const u=a.musterUnit(f,t,f.units[0]);a.placeUnit(u,{div:0,yaw:t?Math.PI:-Math.PI/2,spots:[{s:u.ships[0],x:0,z:t?(flight?-5:-2):0}]})}
 const [s,t]=g.ships;const guns=s.weapons.filter(w=>a.bears(s,w,t));if(!flight)assert(guns.length)
 for(const commit of [false,true]){
 const act=a.step385();await Promise.resolve();if(!g.prompt)await act;assert(g.prompt);const {body,title}=g.prompt;console.log(title,body);assert(title.includes(flight?'Launch':'Fire'));assert(body.includes(t.name));assert.deepEqual(g.step385.aim902,[s.x,s.z,t.x,t.z]);assert.equal(g.waves.length,0);assert(guns.every(w=>!w.fired));if(commit)globalThis.bfgBench={};g.prompt.res(commit);await act;assert(!g.busy&&!g.step385);if(!commit)continue
 if(flight){assert.equal(g.waves.length,1);const w=g.waves[0];assert.equal(w.goal.ship,t);assert.deepEqual(a.waveGoal(w),[t.x,t.z]);assert(title.includes(a.craftName(w.sq)))}else assert(guns.every(w=>w.fired))
 }
}
