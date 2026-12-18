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
assert.equal(lists.length,24)
g.scen='chance'
for(g.atk of [0,1]){
 let pass=0,warn=0,lower=0
 for(const team of [0,1]){
  for(const list of lists){
   const b=a.chanceList235(team,list);assert(b)
   const why=a.buildWhy(b)
   if(team!==g.atk&&list==='kabal5'){assert.equal(why,'520 points over 1000');warn++;continue}
   if(list==='hivefleet'||team!==g.atk&&['bakka'].includes(list)){assert.match(why,/No .*starter/);warn++;continue}
   assert.equal(why,'',list);pass++
   assert.equal(a.fleetOf(b).units.length,b.units.length)
   for(const [rank,c] of a.commandMenu(b).entries()){
    const low={...b,rank}
    if(a.cmdOf(low).ld<9&&a.cmdOf(b).ld>=9&&!a.buildWhy(low,true)){
     assert.match(a.buildWhy(low),/Ld9/);lower++
    }
   }
  }
  const b=a.defaultBuild(team);assert.equal(a.buildWhy(b),'');assert.equal(a.cmdOf(b).ld,9)
  if(team===g.atk){const tight={...b,rank:0,units:[...b.units,{ships:Array(2).fill(team?'infidel':'cobra')}]};assert.equal(a.buildWhy(tight),'');assert.match(a.buildWhy({...tight,rank:b.rank}),/over/)}
 }
 console.log({atk:g.atk,pass,warn,lower})
}
