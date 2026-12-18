import assert from 'node:assert/strict'
import {solo,check269,count269} from '../honours.js'
import {citations,scenarios} from '../citations.js'
import {awards} from '../medallist.js'
import fs from 'node:fs'
let r;globalThis.me={name:'test'};globalThis.having=()=>[{player:me,ribbons:r}]
for(const name of ['conquer','bane']){const spec=JSON.parse(fs.readFileSync('world.config.yaml','utf8').split('  '+name+': ')[1].split('\n')[0]);assert.deepEqual([spec.name,spec.description],awards[name]);const t=JSON.parse(fs.readFileSync(spec.trophy));const [x,y,z]=t.size;assert(t.layers.length===y&&t.layers.every(l=>l.length===z&&l.every(a=>a.length===x)))}
function* picks(start,need,have=[]){if(!need){yield have;return}for(let i=start;i<=scenarios.length-need;i++)yield* picks(i+1,need-1,[...have,i])}
let n=0;for(const selected of picks(0,30))for(const hard193 of [true,false]){r={flags:new Uint8Array(256),hardWins269:new Uint8Array(64),factions:Array(12).fill(0),wins:0,soloWins:0,duelWins:0,splitWins:true};for(const [idx,scen] of scenarios.entries()){if(!selected.includes(idx))continue;const g={scen,hard193,result:'VICTORY'};solo(g,{},1,0,false);solo(g,{},1,0,false)}assert.equal(r.soloWins,30);assert.equal(count269(r,true),hard193?30:0);assert.equal(r.flags[citations.indexOf('conquer')],1);assert.equal(r.flags[citations.indexOf('bane')],+hard193);n++}console.log(n,'any 30 of',scenarios.length,'passed both difficulties')
