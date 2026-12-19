import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={left:true};const a=await loadGame(['newGame','G','muster1350','forced1350','disengageTests']);
for(const team of [0,1]){
 a.newGame();const g=a.G;Object.assign(g,{auto:true,scen:'fan50202',phase:'move',atk:team,actor:team,turn:2,first:team});const s={team,name:'Fiend',cls:'fiend5',faction:'darkeldar',hp:6,maxHp:6,ld:8,bridge:0,ups:[],weapons:[],crit:{},x:0,z:0,tag:{}};s.unit={team,ships:[s]};const d={...s,x:7,team:1-team,hp:3};d.unit={team:d.team,ships:[d]};g.ships=[s,d];g.units=[s.unit,d.unit];a.muster1350(team);s.hp=3;a.muster1350(team);assert(!a.forced1350(s));g.turn++;a.muster1350(team);assert(a.forced1350(s));assert(!a.forced1350(d));assert(!a.forced1350({...s,faction:'chaos'}));Math.random=()=>.99;await a.disengageTests(team);assert.equal(s.noAct,'3:'+team);Math.random=()=>0;await a.disengageTests(team);assert(!s.off);g.turn++;a.muster1350(team);await a.disengageTests(team);assert(s.disengaged&&s.off,JSON.stringify([g.log,g.dice,s.tried1350]))
}
console.log('both seats: timing, eligibility, fail, duplicate suppression, next turn exit')
