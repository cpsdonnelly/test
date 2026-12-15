import assert from 'node:assert/strict'
import {sink,checkKills} from '../honours.js'
import {citations} from '../citations.js'
import {awards} from '../medallist.js'
globalThis.me={}
const fresh=()=>({flags:new Uint8Array(256),kills:new Uint32Array(5),rams:0})
let r=fresh();globalThis.having=()=>[{player:me,ribbons:r}]
const flag=k=>citations.indexOf('kill'+k)
for(let k=0;k<6;k++){
 r=fresh();const n=k===0?15:5;assert(awards['kill'+k][1].startsWith(`Destroy ${n} `))
 for(let i=1;i<=n+1;i++){sink(k);assert.equal(r.flags[flag(k)],Number(i>=n))}
}
r=fresh();r.kills.fill(5);r.rams=5;checkKills(r);for(let i=0;i<6;i++)assert.equal(r.flags[flag(i)],Number(i>0));r.kills[0]=10;r.flags[flag(0)]=3;checkKills(r);assert.equal(r.flags[flag(0)],3)
r=fresh();for(let i=0;i<5;i++)sink(6);assert(r.flags[flag(1)]&&r.flags[flag(2)]);console.log('Six kill thresholds, saved counts, legacy award and boarding torpedoes passed')
