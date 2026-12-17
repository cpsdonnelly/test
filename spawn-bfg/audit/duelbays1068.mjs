import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const text=readFileSync('online.js','utf8')
const slice=(l,r)=>text.slice(text.indexOf(l),text.indexOf(r,text.indexOf(l)))
const check=Function('mark','power','chosen','start',slice('function boats1064','function launchWave')+`const bay={bays:1},heldBit=()=>false,coverPick=[];coverPick[chosen]=start;${slice('if(!bay.mine&&!heldBit','else{held[chosen]^=64')}return coverPick[chosen]`)
const resolve=Function('s','w','cover',slice('function boats1064','function launchWave')+'return '+slice('!!w.bays&&cover===7',');w.loaded=false'))
for(const cls of ['mars','dictator','styx','devastation'])for(let chosen=0;chosen<5;chosen++)for(const power of [1,2,4]){
 const s={cls},allowed=['styx','devastation'].includes(cls)
 assert.equal(check(s,power,chosen,0),power>=2?6:allowed?7:chosen+1)
 assert.equal(check(s,power,chosen,6),allowed?7:chosen+1)
 assert.equal(check(s,power,chosen,7),chosen+1)
 assert.equal(resolve(s,{bays:power},7),allowed);assert(!resolve(s,{mine:power},7));assert(!resolve(s,{bays:power},6))
}
console.log('60 carrier order menu and resolution branches')
