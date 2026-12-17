import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {loadGame} from './loadgame.mjs'
const a=await loadGame(['G','newGame','musterUnit','score75','capacity75']);globalThis.bfgBench={};a.newGame();const g=a.G;Object.assign(g,{ships:[],units:[],fleets:[],cmd:[null,null],auto:true,turn:1,scen:'fleet',atk:0,phase:'move',log:[]});
for(const team of [0,1])for(const k of ['attach411Hereticus1','attach411Xenos1']){const u={name:'Inquisition',ships:[['lunar','Lunar']],up:[k]},s=a.musterUnit({list:'gothic',team,cmd:false,units:[u]},team,u).ships[0];assert.equal(s.ld,10);assert.equal(s.sentry,k.includes('Xenos'));assert.equal(s.elite333.pts,75);assert(s.boardTorp)}
const src=readFileSync('game.js','utf8');const retry=Function('s','mob','ld','hasUp','return '+src.match(/const retryLd=(.*?);/)[1]);for(const mob of [false,true])for(let ld=2;ld<=10;ld++)assert.equal(retry({ups:['axe73']},mob,ld,(s,k)=>s.ups.includes(k)),mob?ld:Math.min(ld+2,10));
const s={team:0,x:0,z:0,base:.2,hp:5,ready75:true,travel43:0,ups:['snake73'],weapons:[],cls:'killkroozer',unit:{ships:[]}};Object.assign(g,{ships:[s],strike75:{x:0,z:0,r:1},bp75:0});a.score75(0);assert.equal(g.bp75,6+a.capacity75(s));a.score75(0);assert.equal(g.bp75,6+a.capacity75(s));console.log('Both Inquisitors, Blood Axe retry, Snakebite point once per turn')
