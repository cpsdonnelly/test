import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame(['newGame','G','layout','aiPlace','field678','makePiece','defaultBuild']);globalThis.bfgBench={left:true}
for(const atk of [0,1])for(let seed=1;seed<=20;seed++){
 a.newGame();const g=a.G;Object.assign(g,{scen:'fan50202',atk,auto:true,terrain:[],ships:[],units:[]});a.field678({n:9},a.makePiece,(p,x,z)=>g.terrain.push({...p,x,z}));assert.equal(g.terrain[0].size,'medium');const u={team:1-atk,ships:[{base:.16}]};for(const [x,z,ok] of [[0,0,false],[6,0,true],[6.01,0,false],[3.6,4.8,true],[3.61,4.8,false]])assert.equal(a.layout(u,[x,z]).ok,ok)
 u.team=atk;assert(!a.layout(u,[0,5]).ok);assert(a.layout(u,[8,5]).ok)
 for(const [i,row] of a.defaultBuild(atk).units.entries()){const unit={team:atk,pts:400-i,name:'test',ships:row.ships.map(cls=>({cls,off:true,base:.16,team:atk,weapons:[],ups:[],name:cls}))};g.units.push(unit);g.ships.push(...unit.ships)}
 for(let i=0;i<4;i++)a.aiPlace(g.units.filter(q=>!q.placed),atk);for(const s of g.ships){assert(!s.off&&s.z>=4.5&&Math.hypot(s.x,s.z)>=9);for(const t of g.ships)if(s!==t)assert(Math.hypot(s.x-t.x,s.z-t.z)>=.32)}
}console.log('40 simulated 750-point placements · both seats · 60/90 boundaries and overlap')
