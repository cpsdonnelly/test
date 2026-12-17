import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
let data;globalThis.storage={async write(k,v){if(k==='positions385')data=v},async read(k){if(k==='positions385'&&data)return new TextEncoder().encode(data)}};globalThis.bfgBench={}
const a=await loadGame('G newGame POS385 savePos385 loadPos385'.split(' '));a.newGame();delete globalThis.bfgBench
const g=a.G;Object.assign(g,{scen:'fleet',phase:'move',actor:0,auto:false,busy:false,ships:[],units:[],terrain:[],waves:[],salvos:[],blasts:[],mines:[],sel:-1,edit385:null,head:null,aim:false,wsel:null,tbAim:false,prompt:null})
const u={team:0,ships:[]},s={cls:'lunar',speed:20,ld:8,turrets:2,shields:2,weapons:[],crit:{fire:0},team:0,x:1,z:2,hp:5,maxHp:8,base:.16,yaw:0,unit:u};u.ships.push(s);g.ships.push(s);g.units.push(u)
for(let turn=1;turn<=11;turn++){g.turn=turn;await a.savePos385()}
assert.equal(JSON.parse(data).length,10);g.phase='scenario';const act=a.loadPos385();g.prompt.res('alt');await Promise.resolve();assert.equal(JSON.parse(data).length,9);g.prompt.res(false);await Promise.resolve();g.prompt.res(true);await act;assert.equal(a.G.turn,9);assert(a.G.practice385&&a.G.custom823);assert.equal(a.G.ships[0].unit,a.G.units[0]);console.log('10 slots, delete, next, load, practice, reference identity passed')
