import {loadGame} from './loadgame.mjs'
import {outcome680} from '../fan678.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame(['newGame','G','musterUnit']);a.newGame();Object.assign(a.G,{scen:'fleet',units:[],ships:[],cmd:[null,null],fleets:[],auto:true,turn:1});
for(const team of [0,1]){
 const load=(c,k,list,count=1)=>{const u={name:c,ships:Array.from({length:count},(_,i)=>[c,c+i]),up:[k]};return a.musterUnit({team,list,units:[u],cmd:false},team,u)}
 for(const c of ['mdictator','mlunar','mendeavour','mendurance','mdefiant'])assert(!load(c,'plasma83','explorator').ships[0].weapons.some(w=>w.fp&&w.range===30));assert(load('dominator','longD','gothic').ships[0].weapons.some(w=>w.fp===6&&w.range===45));assert(load('despoiler','spire85','incursion').ships[0].weapons.some(w=>w.lance===4&&w.range===45));assert.deepEqual(load('prowler','vents4','vanguard4',3).ships.map(q=>q.ups.includes('vents4')),[false,false,true]);assert.equal(load('scythe','crypRoll70','dynasty').cryptek.rerolls,1)
 for(const k of ['pir516_1','pir516_3'])assert.equal(load('murder',k,'wolf509').ships[0].elite333.rerolls,Number(k.slice(-1)))
 for(const dead of [false,true])for(const lost of [false,true]){const ships=[{team,cls:'voidDragon4',escaped:!dead,dead},{team,cls:'wraith4',escaped:!lost,dead:lost}];assert.equal(outcome680({n:168},ships,team,4,0,s=>!s.dead),dead?1-team:team)}
}console.log('Fitted profiles, officers, Eternity survival')
