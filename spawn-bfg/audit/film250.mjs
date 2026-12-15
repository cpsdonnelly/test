import assert from 'node:assert/strict'
import fs from 'node:fs'
const t=fs.readFileSync('game.js','utf8');let removed=[]
const test=Function('prior','destroy',`let REC=prior,RP=null, G={terrain:[]},LO, HD,tbl='main',TAG_STYLE=()=>'',fx=[],setTbl=()=>{},play=()=>{},spawn=x=>x,CLASSES={},spawnPiece=()=>{},project=()=>({g:G,snaps:[{},{}],meta:[]}),scenery=()=>[1,2];function clearFlash36(){}function machReplay112(){}${t.slice(t.indexOf('function watchFilm('),t.indexOf('function clearFlash36('))}${t.slice(t.indexOf('function startReplay('),t.indexOf('function rpTurnStart('))};watchFilm({});endReplay();return [REC===prior,RP===null]`)
for(let prior of [null,{snaps:[]},undefined]){removed=[];assert.deepEqual(test(prior,o=>removed.push(o)),[true,true]);assert.deepEqual(removed,[1,2])}console.log('archive first open, prior game and empty recording cleanup')
