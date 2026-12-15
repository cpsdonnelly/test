import {separate,winLine,settle,solo} from '../honours.js'
import {citations} from '../citations.js'
import assert from 'node:assert/strict'
globalThis.me={friends:[]};let r;globalThis.having=()=>[{player:me,ribbons:r}];for(let count=0;count<15;count++)for(let mixed of [0,1]){
 r={wins:count,soloWins:0,duelWins:0,elo:mixed?1000:0,factions:new Uint32Array(12),flags:new Uint8Array(256)};separate(r);assert.equal(r.soloWins,mixed?0:count);solo({result:'VICTORY',scen:'fleet',fleets:[{list:0}]},[{side:0}],100,0,false);let B={books:[1,2].map(salt=>({online:{salt}})),side:0,end:'Victory'};settle(B);settle(B);assert.equal(r.duelWins,1);assert.equal(r.soloWins,mixed?1:count+1);assert.equal(r.wins,count+2);assert.equal(winLine(r).includes('Unsorted'),!!(mixed&&count))
}console.log('30 legacy/current win histories')
