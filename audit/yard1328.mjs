import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const a=await loadGame(['newGame','G','fit1328','fitted1002','POINTS','CLASSES','chief80']);a.newGame();a.G.scen='fleet'
const s=fs.readFileSync('online.js','utf8'),{options,unpack,variants1292,swaps1285}=Function('size1278',s.slice(s.indexOf('const options=['),s.indexOf('let edit=null,wing'))+';return {options,unpack,variants1292,swaps1285}')(()=>4)
let n=0
for(let list=13;list<=options.length;list++)for(let team=0;team<2;team++)for(let j=0;j<=(list>=30?variants1292[list-30]:swaps1285[options[list-1][1]]).length;j++){
const b=unpack({points:a.POINTS,classes:a.CLASSES},{list,fit:[j,...Array(10).fill(0)]},team)
for(const u of b.units)if(u.up?.length)for(const i of u.ships.keys()){const p=a.fit1328(b,u,i),q=a.fitted1002(b,u,i);assert.deepEqual(p.weapons,q.weapons);assert.equal(p.shields,q.shields);if(u.up.includes('dauntFish'))assert.equal(p.skin79,'dauntfish235');if(p.skin79)assert(fs.existsSync(p.skin79+'.js'),p.skin79);n++}}
assert(n);assert.equal(a.chief80({faction:'orks',crew80:7},{ld:9}),7);console.log('yard profiles',n)
