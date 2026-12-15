import {loadGame} from './loadgame.mjs'
import {dock} from '../docks.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame(['newGame','G','musterUnit','POINTS']);a.newGame();assert.equal(a.POINTS.mines,40)
for(const team of [0,1])for(const yard of [false,true]){
const s=a.musterUnit({},team,{ships:[['wplat','Orbit']],name:'Orbit'}).ships[0];dock.station(s,yard)
assert.deepEqual([s.hp,s.pts,s.shields,s.armor,s.armorFront,s.turrets,s.speed,s.base,s.fixed],[yard?6:8,yard?90:150,2,6,6,yard?3:4,0,.16,true]);const [m,b,l]=s.weapons;assert.deepEqual([m.fp,m.range,b.bays,l?.lance,l?.range],[yard?4:12,yard?30:60,4,yard?undefined:3,yard?undefined:30]);for(const w of s.weapons.filter(w=>!w.bays))assert.deepEqual(new Set(w.arcs),new Set(['front','rear','left','right']));console.log(team,s.title,'pass')}
