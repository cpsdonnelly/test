import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame(['newGame','G','musterUnit']);a.newGame();Object.assign(a.G,{scen:'fleet',units:[],ships:[],cmd:[null,null],fleets:[],auto:true,turn:1});let n=0
for(const team of [0,1]){
const load=(c,up=[],list='kororvesh')=>{const u={name:c,ships:[[c,c]],up};const f={team,list,units:[u],cmd:false};n++;return a.musterUnit(f,team,u).ships[0]}
for(let hp=6;hp<=16;hp++){const s=load('kroot2530',hp===10?[]:['krootHP'+hp]);assert.deepEqual([s.hp,s.maxHp,s.weapons[0].fp],[hp,hp,hp+2])}
assert.equal(load('trader62',['arm62']).hp,load('trader62').hp+2);const p=load('protector',['reach62']);assert(p.weapons.some(w=>w.lance&&w.range===45));assert(p.weapons.some(w=>w.arc==='front'&&w.fp===4))
for(const [c,ks] of [['kraken',['krFeed464','krClaw464','krBio464','krDuct464']],['edrone',['edFeed464','edBio464','edDuct464']],['vdrone',['vdFeed464']]])for(const k of ks){const s=load(c,[k],'hivefleet');if(k.includes('Feed'))assert.equal(s.tendrils5,1);else if(k.includes('Claw'))assert.equal(s.claws5,2);else if(k.includes('Duct'))assert.equal(s.weapons[0].torp,2);else assert.equal(s.weapons[0].lance,2)}
}console.log(n,'mustered hulls')
