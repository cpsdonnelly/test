import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={}
const a=await loadGame('G newGame force1146 muster fleetOf deploy1146 reveal1152 flights1146 pack385 unpack385 graph1056'.split(' '));let cases=0
for(const scen of ['fan40005','fan90061'])for(const atk of [0,1])for(let blank=0;blank<4;blank++){
 a.newGame();const g=Object.assign(a.G,{scen,atk,auto:true,turn:1,phase:'move',blank1152:blank});a.muster([0,1].map(t=>a.fleetOf(a.force1146(t))));a.deploy1146();const round=()=>a.unpack385(JSON.parse(JSON.stringify(a.pack385(g))),[])
 const p=round();assert(!a.graph1056(p));assert.equal(p.pings1152.length,4);assert.equal(p.blank1152,blank)
 const overlap=round();overlap.pings1152[1].z=overlap.pings1152[0].z;assert.match(a.graph1056(overlap),/four Slot contacts/)
 await a.reveal1152(atk);assert.equal(g.waves.length,0);await a.reveal1152(1-atk);await a.reveal1152(1-atk)
 const q=round();assert(!a.graph1056(q),a.graph1056(q));assert.equal(q.waves.length,3);assert(q.waves.every(w=>w.sq.length===4));assert(q.waves.every(w=>w.z!==p.pings1152[blank].z));assert.equal(q.pings1152.length,0)
 q.pings1152=p.pings1152;assert.match(a.graph1056(q),/reveal state/);q.pings1152=[];q.blank1152=4;assert.match(a.graph1056(q),/decoy/)
 const n=g.waves.length;g.waves.shift();await a.flights1146(atk);assert.equal(g.waves.length,n-1);g.turn++;await a.flights1146(atk);assert.equal(g.waves.length,n);assert.equal(Math.abs(g.waves.at(-1).from.z),5.75);cases++
}console.log('Slot pre/post save, hidden contact and replenishment',cases)
for(const scen of ['fan40005','fan90061'])for(const atk of [0,1])for(let real1242=0;real1242<16;real1242++){
 a.newGame();const g=Object.assign(a.G,{scen,atk,real1242,turn:1,auto:true,phase:'move'});a.muster([0,1].map(t=>a.fleetOf(a.force1146(t))));a.deploy1146();await a.reveal1152(1-atk);const q=a.unpack385(JSON.parse(JSON.stringify(a.pack385(g))),[]);assert(!a.graph1056(q),a.graph1056(q));const expected=[-3,-1,1,3].filter((z,i)=>real1242&(1<<i));assert.deepEqual([...new Set(g.waves.map(w=>w.from.z))],expected);
 if(expected.length===2){assert.equal(q.waves.length,2);assert.equal(q.flight1152,2);assert(q.waves.every(w=>w.sq.length===4))}
 if(!real1242){g.turn++;await a.flights1146(atk);assert(g.waves.length)}
}console.log('64 Slot selections')
for(const scen of ['fan40005','fan90061'])for(const atk of [0,1]){
 a.newGame();const g=Object.assign(a.G,{scen,atk,real1242:15,turn:1,auto:true,phase:'move'});a.muster([0,1].map(t=>a.fleetOf(a.force1146(t))));a.deploy1146();await a.reveal1152(1-atk)
 const q=a.unpack385(JSON.parse(JSON.stringify(a.pack385(g))),[]);assert(!a.graph1056(q));const w=q.waves[0];w.team=1-atk;assert.match(a.graph1056(q),/relay flight/);w.team=atk;const x=w.from.x;w.from.x=null;assert.match(a.graph1056(q),/relay flight/);w.from.x=x;q.flight1152=scen==='fan40005'?6:8;assert.match(a.graph1056(q),/initial Slot/)
}console.log('12 Slot restore rejections')
