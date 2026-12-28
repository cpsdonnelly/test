import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('G newGame pelFleet515 POINTS check558 fixAdm'.split(' '));a.newGame();let g=a.G;Object.assign(g,{scen:'pelu',atk:1});const f=a.pelFleet515();assert.equal(f.units.reduce((v,u)=>v+a.POINTS[u.ships[0][0]],40*f.fields),1500);
function check(list,ships,cmd=false){const b={team:0,list,units:ships.map(c=>({ships:[c]})),cmd,rank:0};a.fixAdm(b);return a.check558(b,true,1500,0)}
assert(check('gothic',Array(4).fill('emperor')));assert.match(check('gothic',['emperor']),/three/);assert.equal(check('armageddon',['lunar','gothic','arm396','oberon'],true),'');assert(check('gothic',['lunar','mars']));assert(check('armageddon',['smbarge']));
console.log('passed')
