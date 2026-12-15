import assert from 'node:assert/strict'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const raw=fs.readFileSync('game.js','utf8')
const src=raw.replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/limits-');let a
try{
 fs.writeFileSync(dir+'/game.mjs',src+`\nexport {defaultBuild,chanceBuild,newGame,G,LISTS,buildWhy,buildPts,raiders242,wings240,encounter235,chanceList235,kindOf,cmdOf,commandMenu,fleetOf}`)
 a=await import(dir+'/game.mjs')
}finally{fs.rmSync(dir,{recursive:true})}
a.newGame()
const g=a.G,lists=Object.keys(a.LISTS),fac=l=>a.LISTS[l].fac||(a.LISTS[l].side?'chaos':'imperial')
for(const atk of [0,1]){Object.assign(g,{atk,scen:'chance',phase:'build'});const b=a.chanceList235(1-atk,'gothic');console.log(b.units,a.buildWhy(b));b.units.push({ships:[b.units[b.adm.u].ships[0]]});console.log(a.buildWhy(b));if(!a.buildWhy(b))throw Error('accepted second senior')}
