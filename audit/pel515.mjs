import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('G newGame pelFleet515 squad521 POINTS check558 fixAdm'.split(' '));a.newGame();let g=a.G;Object.assign(g,{scen:'pelu',atk:1});const script=(...answers)=>q=>{assert(answers.length,q.body);return answers.shift()};let f=await a.pelFleet515(0,script(),true);assert.equal(f.units.reduce((v,u)=>v+a.POINTS[u.ships[0][0]],40*f.fields),1500);
f=await a.pelFleet515(0,script(false,true,true,true,true,true,false,true,'alt',true),false);assert.equal(f.list,'armageddon');assert.equal(f.fields,4);assert.equal(f.units.length,1);
function check(list,ships,cmd=false){const b={team:0,list,units:ships.map(c=>({ships:[c]})),cmd,rank:0};a.fixAdm(b);return a.check558(b,true,1500,0)}
assert(check('gothic',Array(4).fill('emperor')));assert.match(check('gothic',['emperor']),/three/);assert.equal(check('armageddon',['lunar','gothic','arm396','oberon'],true),'');assert(check('gothic',['lunar','mars']));assert(check('armageddon',['smbarge']));
Object.assign(g,{scen:'gauntlet',holds517:10});for(let ork of [true,false])for(let n=ork?3:2;n<=(ork?10:6);n++){let min=ork?3:2;const r=await a.squad521(ork,500,false,script(...ork?[]:[true],true,...Array(n-min).fill(false),true,'alt',true));assert.equal(r.units[0].ships.length,n)}console.log('passed')
