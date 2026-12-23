import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame(['G','start586','friendlyRun','torpAim','TR'])
a.start586(6,'');const g=a.G,s=g.ships[0],q=g.ships[1];Object.assign(s,{x:0,z:0,yaw:0});g.terrain=[]
function risk(){return a.friendlyRun(s,a.torpAim(s,[0,-4],false))===q}
Object.assign(q,{x:0,z:-2});assert(!risk());q.team=s.team;assert(risk());q.z=-3.5-q.base;assert(!risk());q.z=-3.01;assert(risk());q.z=-2;q.x=q.base+a.TR+.01;assert(!risk());q.x-=.02;assert(risk());q.low=true;assert(!risk());q.low=false;q.x=0;q.z=-s.base-q.base;assert(!risk());q.z=-2;s.boardTorp=true;s.loadPick=1;assert(!risk());console.log('8 first-run cases passed')
const warn=()=>a.friendlyRun(s,a.torpAim(s,[0,-4],false))?.name
q.off=true;s.loadPick=0
const wave={sq:['F'],team:s.team,from:s,x:0,z:-1};g.waves=[wave];assert.equal(warn(),'Fighter screen');wave.cap=s;assert(!warn());wave.cap=null;wave.sq=['B'];assert(!warn());wave.sq=['F'];s.loadPick=1;assert(!warn());g.waves=[]
const v={str:2,x:-3,z:-1,yaw:-Math.PI/2,team:s.team,from:s};g.salvos=[v];assert.equal(warn(),'Torpedo salvo');s.loadPick=0;v.z=0;assert.equal(warn(),'Incoming friendly salvo');v.x=0;assert.equal(warn(),'Salvo at launch');v.z=-1;assert(!warn());v.x=-3;v.team=1-s.team;assert(!warn());console.log('9 ordnance cases passed')
