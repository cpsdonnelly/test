import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={};const a=await loadGame('newGame G musterUnit ldNow braceLd43'.split(' '));let count=0
for(const team of [0,1])for(const k of [0,1,2,3,4,5]){
 a.newGame();const g=Object.assign(a.G,{scen:'fleet',turn:1,ships:[],units:[],terrain:[],blasts:[],auto:true});const ships=k===5?Array(4).fill('prowler'):[...Array(k).fill('kraken'),...Array(12-2*k).fill('vdrone')];const u=a.musterUnit({list:'vanguard4'},team,{ships:ships.map((c,i)=>[c,'Test '+i])});const s=u.ships;for(const q of s)Object.assign(q,{off:false,x:1,z:1});for(let i=0;i<s.length;i++){
 const expected=k===5?Math.min(10,6+s.length-i):Math.min(10,Math.max(6,s.length-i+Math.max(0,k-i)));assert.equal(a.ldNow(s[i]),expected);assert.equal(a.braceLd43(s[i]),Math.max(7,expected));s[i].dead=true;count++}}
console.log(count,'Vanguard casualties, surviving leadership and brace checks')
