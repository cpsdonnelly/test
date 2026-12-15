// Run with node audit/locks249.mjs in the world root. No battles or training.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import {role249,pick249} from '../eligibility249.js'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
let src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {newGame,G,SCENS,LISTS,allowed236,buildWhy,buildPts,defaultBuild,raiders242,patrol238,wings240,encounter235,chanceList235,kindOf,clash235}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame()
const g=a.G, lists=Object.keys(a.LISTS),fac=l=>a.LISTS[l].fac||(a.LISTS[l].side?'chaos':'imperial')
const ref={clash:221,fleet:245,bait:261,parol132:289,chance:305,raid:366,blockade:390,daemon131:416,hidden:430,rear:512,navigate:538,docks:566,purge:604,alien135:647,surprise136:679,assault:703,escalation:740,engage:776,pelu:848,mach:883,iyanden:915,clashline:1027,breaker:1051,ambush:1075,convoy:1101,spaceport:1125,rescue:1147,storm:1171,strike:1195,domination:1229}
assert.deepEqual(Object.keys(ref).sort(),Object.keys(a.SCENS).sort());assert.equal(lists.length,23)
let rows=0,wings=0
for(const scen in ref){g.scen=scen
 const pair=[]
 for(g.atk of [0,1])for(const team of [g.atk,1-g.atk]){
  const atk=team===g.atk, show=[],extra=[],invalid=[],fallback=[]
  for(const l of lists){rows++;const f=fac(l),b={list:l,team},block=role249(scen,atk,f)
   assert.equal(!!block,f==='tyranids'&&(atk?scen==='purge':['convoy','hidden','navigate'].includes(scen)))
   let yes=a.allowed236(team,l)
   if(scen==='pelu'||scen==='mach')yes=f===(atk?(scen==='pelu'?'orks':'chaos'):'imperial')
   if(scen==='hidden')yes=atk?!!a.raiders242(l,team):f!=='tyranids'&&!!a.patrol238(team,l).units.length
   if(scen==='clash')yes=!!a.clash235(b).length
   if(scen==='chance'){
    const preset=a.chanceList235(team,l);yes=!!preset
    if(yes&&a.buildWhy(preset))invalid.push(l)
    if(!atk&&a.encounter235(b).flags.every(c=>a.kindOf(c)==='cr'))fallback.push(l)
   }
   if(scen==='alien135'&&!atk){const pool=a.wings240(b);assert.equal(!!pool.length,!['harvest','dynasty','hivefleet','vanguard4','gestating','banisher','banishergk'].includes(l));for(const wing of pool){assert.notEqual(fac(wing.list),f);assert(a.buildPts(wing)<=250);assert.equal(a.buildWhy(wing),'');wings++}}
   if(yes){show.push(l);if(block)extra.push(l)}
  }
  pair.push({n:show.length,invalid,extra,fallback})
 }
 assert.deepEqual(pair.slice(0,2),pair.slice(2));console.log(ref[scen],scen,...pair.slice(0,2).map(r=>r.n),...pair.slice(0,2).filter(r=>r.invalid.length||r.extra.length))
}
console.log({rows,wings})
// Fold faces 1–3 (no ships) into one state; 4^5 distinct tier histories per list.
g.scen='hidden';g.atk=0;let tested=0
for(const list of lists){const pool=a.raiders242(list,0);let missed=0,changed=0
 for(let code=0;code<1024;code++){
  let q=code,picked=[],altered=false;tested++
  for(let i=0;i<5;i++,q>>=2){const j=(q&3)-1;if(j<0)continue
   const e=pick249(list,pool[j],picked);if(!e){missed++;break}
   assert(e.pts<=[100,150,200][j]);picked.push(e);if(e!==pool[j][0])altered=true
   const count=c=>picked.reduce((n,r)=>n+(r.c===c?r.n:0),0)
   if(list==='harvest')assert(count('shroud')<=3)
   if(list==='banisher')assert(count('gkstrike')<=3)
   if(list==='expedition')assert(count('rtconveyor')<=1)
   if(list==='vanguard4'&&j<2)assert(e.n*(e.c==='kraken'?2:1)>=6)
   assert(!['warden5','orca4','messenger4'].includes(e.c))
  }
  if(altered)changed++
 }
 if(missed||changed)console.log(list,{missed,changed})
}
console.log({tested})
