// Every released sheet must offer a legal starting fleet to both seats.
import {loadGame} from './loadgame.mjs'
import {readFileSync} from 'node:fs'
globalThis.bfgBench={}
const a=await loadGame('SCENS defaultBuild buildWhy buildPts LIMIT_ newGame G'.split(' '),{simulation:true})
const codes=[...readFileSync(new URL('../publicSheets.js',import.meta.url),'utf8').matchAll(/^ (fan\d+):"(?:solo|both)"/gm)].map(m=>m[1])
let bad=0
for(const scen of codes)for(const atk of [0,1]){
 globalThis.bfgAtk=atk;a.setup({scen,atk,auto:true})
 for(const t of [0,1]){
  if(!(a.LIMIT_(t)>0))continue
  let why,b;try{b=a.defaultBuild(t,null,true);why=a.buildWhy(b)}catch(e){why=String(e)}
  if(why){bad++;console.log(scen,'atk',atk,'seat',t,b?.list,a.buildPts?.(b),'/',a.LIMIT_(t),why)}
 }
}
console.log(bad?bad+' illegal starters':'All starters legal · '+codes.length+' sheets')
process.exitCode=bad?1:0
