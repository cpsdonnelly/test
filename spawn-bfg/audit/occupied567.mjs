import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame(['G','newGame','worlds507','musterUnit','placeUnit','LISTS']);let n=0,shops=0,virgin=0;const fails=[]
for(const list of Object.keys(a.LISTS))for(const side of [0,1])for(const total of [660,890,995])for(const r of [.6,1,1.5]){
 assert(a.LISTS[list])
 a.newGame();const g=a.G,terrain=[-3.6,3.6].map(x=>({kind:'planet',x,z:1.6,r,well:1.5,size:r===.6?'small':r===1?'medium':'large'}));Object.assign(g,{scen:'fleet',atk:1-side,ter0:{zone:4},ships:[],units:[],fleets:[{list:'gothic'},{list:'incursion'}],terrain,service:null,auto:true});g.fleets[side]={list}
 for(const P of terrain){const u=a.musterUnit(g.fleets[1-side],1-side,{name:'existing',ships:[['lunar','Sentinel']]});const s=u.ships[0];a.placeUnit(u,{spots:[{s,x:P.x+r+.35,z:P.z}],yaw:0,div:0})}
 const orig=g.ships.map(s=>[s.x,s.z]);await a.worlds507(terrain,side,total,()=>true,()=>6);assert.deepEqual(orig,g.ships.slice(0,2).map(s=>[s.x,s.z]));assert.equal(g.worlds507.length,2);shops+=2;let bank=Math.min(333,1000-total);for(let j of g.worlds507){bank-=Math.max(0,j.spent-j.bonus);assert(bank>=0&&j.bank===bank)}
 if(g.ships.length===2)virgin++
 for(const [i,s] of g.ships.entries()){if(i<2)continue;n++;assert.equal(s.team,side);const legal=Math.abs(s.x)+s.base<=6.001&&Math.abs(s.z)+s.base<=4.001&&terrain.some(p=>{const d=Math.hypot(s.x-p.x,s.z-p.z);return d>=p.r+s.base-.001&&d<=p.r+p.well-s.base+.001})&&!g.ships.slice(0,i).some(q=>Math.hypot(s.x-q.x,s.z-q.z)<q.base+s.base-.0001);if(!legal)fails.push({list,side,total,r,cls:s.cls,x:s.x,z:s.z,base:s.base})}
}console.log({n,shops,noNewShips:virgin,issues:fails.length},fails.slice(0,3),Object.keys(a.LISTS));assert(!fails.length)
