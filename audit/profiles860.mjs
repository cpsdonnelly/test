import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('newGame G POINTS CLASSES musterUnit'.split(' '));a.newGame();Object.assign(a.G,{scen:'fleet',units:[],ships:[],cmd:[null,null],fleets:[],auto:true,turn:1})
let n=0;for(const [c,cost,fp,torp,bays] of [['dragon4',270,12,8,0],['wraith4',180,8,4,0],['hunt4',45,3,0,0],['charybdis',235,16,0,2],['kraken',45,6,0,0],['duct5',40,0,2,0],['edrone',20,4,0,0],['vdrone',30,4,0,0]]){
 const w=a.CLASSES[c].weapons;const sum=k=>w.reduce((x,q)=>x+(q[k]||0),0);assert.deepEqual([a.POINTS[c],sum('fp'),sum('torp'),sum('bays')],[cost,fp,torp,bays],c);n++}
for(const c of ['wraith4','dragon4'])for(const up of [['cwB'],['cwL'],['cwB','cwL']]){const u={ships:[[c,c]],name:c,up},f={team:0,list:'craftworld',units:[u]};const m=a.musterUnit(f,0,u).ships[0];const sum=k=>m.weapons.reduce((x,q)=>x+(q[k]||0),0);const d=c==='dragon4';assert.equal(sum('bays'),up.includes('cwB')?d?4:2:0);assert.equal(sum('torp'),up.includes('cwB')?0:d?8:4);assert.equal(sum('lance'),up.includes('cwL')?d?3:2:0);n++}console.log('fitted profiles',n)
