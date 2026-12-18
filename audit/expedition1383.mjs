import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import {city1383,expedition1383} from '../darkness1380.js'
globalThis.bfgBench={};const a=await loadGame('newGame G muster PRESETS thrustDice'.split(' '))
for(const atk of [0,1])for(const last of [false,true]){
 a.newGame();const g=a.G;Object.assign(g,{scen:last?'fan90201':'fan20006',atk,mode:0,turn:1,auto:true,ships:[],units:[],cmd:[null,null]})
 const fs=[0,1].map(team=>expedition1383(team,atk,last));for(const f of fs)for(const u of f.units){u.name=u.ships[0];u.ships=u.ships.map(c=>[c,c])}a.muster(fs)
 const e=g.ships.find(q=>q.cls==='explorer4');assert.equal(e.hp,last?7:12);assert.equal(e.weapons.length,4);assert.equal(g.ships.filter(q=>q.cls==='warden5'&&q.weapons[0].lance===2).length,2)
 const p=g.ships.find(q=>q.cls==='protector'&&q.team===atk);assert(a.PRESETS(1,p).flat().includes('B'));assert.equal(a.thrustDice(p,[p]).length,5)
 if(last){assert.equal(g.ships.filter(q=>q.cls==='hero4'&&q.braced).length,2);assert(!g.ships.some(q=>q.team!==atk&&q.pdd1380))}else assert.equal(g.cmd[1-atk].rerolls,2)
}
const c={cls:'city496'};city1383(c);assert.equal(c.hp,12);assert.equal(c.weapons[1].torp,6);assert(a.PRESETS(2,c).flat().includes('B'));console.log('four musters and city passed')
