// Characterization, NOT assertions that the defects are required XR behaviour.
// node audit/limits253.mjs [--strict] from world root; no games, no training.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import {pick249} from '../eligibility249.js'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const raw=fs.readFileSync('game.js','utf8')
const src=raw.replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
// Exercise the actual ship selection expression, not the frozen benchmark fleet.
// Preserve historic unsafe head selector for before/after comparison, not a claim about hiddenRun now.
const expr='G.raiders242?.[v-4]?.[0]'
assert(expr,'update probe for changed hiddenRun')
const dir=fs.mkdtempSync('/tmp/limits-');let a
try{
 fs.writeFileSync(dir+'/game.mjs',src+`\nexport {newGame,G,LISTS,buildWhy,buildPts,raiders242,wings240,encounter235,chanceList235,kindOf,cmdOf,commandMenu,fleetOf};export function contact(v){return ${expr}}`)
 a=await import(dir+'/game.mjs')
}finally{fs.rmSync(dir,{recursive:true})}
a.newGame()
const g=a.G,lists=Object.keys(a.LISTS),fac=l=>a.LISTS[l].fac||(a.LISTS[l].side?'chaos':'imperial')
assert.equal(lists.length,24)
let failures=0
function defect(label,yes){console.log(yes?'GAP':'clear',label);if(yes)failures++}
for(g.atk of [0,1]){
 const d=1-g.atk
 console.log('Attacking seat',g.atk)
 g.scen='chance'
 for(const team of [g.atk,d]){
  const bad=[],ordinary=[],rank=[]
  for(const list of lists){
   const b=a.chanceList235(team,list);assert(b)
   if(team===d&&a.encounter235(b).flags.every(c=>a.kindOf(c)==='cr'))ordinary.push(list)
   if(a.buildWhy(b)){bad.push(list);continue}
   if(a.cmdOf(b).ld<9&&a.commandMenu(b).some((c,i)=>c.ld>=9&&!a.buildWhy({...b,rank:i})&&a.cmdOf({...b,rank:i}).ld>=9))rank.push(list)
  }
  console.log(team,{bad,ordinary,rank});defect('preset rejected',bad.length);defect('Ld8 with affordable valid Ld9+',rank.length)
 }
 const b=a.chanceList235(d,'armageddon');b.units.push({ships:['mars']});b.rank=a.commandMenu(b).findIndex(c=>c.ld===9)
 assert.equal(a.cmdOf(b).ld,9);assert.deepEqual(b.units.map(u=>u.ships[0]),['arm396','tyrant','tyrant','mars']);console.log('Armageddon plus Mars',a.buildPts(b),a.buildWhy(b))
 defect('two senior defenders accepted (single-senior reading)',!a.buildWhy(b))
 g.scen='hidden'
 for(const list of lists){
  const pool=g.raiders242=a.raiders242(list,g.atk)
  for(const [i,opt] of pool.entries())for(const e of opt)assert(e.pts<=[100,150,200][i])
  let exhausted=0,changes=0,unsafe=0
  for(let code=0;code<6**5;code++){
   let q=code,seen=[],miss=false,changed=false,illegal=false,counts={}
   for(let i=0;i<5;i++){
    const v=q%6+1;q=Math.floor(q/6);if(v<4)continue
    const x=a.contact(v);counts[x.c]=(counts[x.c]||0)+x.n
    if(list==='harvest'&&counts.shroud>3||list==='banisher'&&counts.gkstrike>3||list==='expedition'&&counts.rtconveyor>1||list==='vanguard4'&&v<6&&x.n*(x.c==='kraken'?2:1)<6)illegal=true
    if(!miss){const y=pick249(list,pool[v-4],seen);if(!y)miss=true;else{seen.push(y);if(y!==x)changed=true}}
   }
   exhausted+=+miss;changes+=+changed;unsafe+=+illegal
  }
  if(exhausted||changes||unsafe)console.log(list,{unsafe,exhausted,changes})
  if(list==='harvest'||list==='banisher')assert.equal(exhausted,26)
  if(list==='vanguard4')assert.equal(exhausted,4651)
  if(unsafe)console.log('Historical selector only:',list,unsafe)
 }
 g.scen='alien135';let total=0;const offered=new Set()
 for(const list of lists){const pool=a.wings240({team:d,list});assert.equal(!!pool.length,!['harvest','dynasty','hivefleet','vanguard4','gestating','banisher','banishergk'].includes(list))
  for(const w of pool){assert.equal(w.team,d);assert.notEqual(fac(w.list),fac(list));assert(a.buildPts(w)<=250);assert.equal(a.buildWhy(w),'');offered.add(w.list);total++}
 }
 console.log('allies',total,'unoffered',lists.filter(l=>!offered.has(l)))
 const navy={team:d,list:'gothic',cmd:false,units:[{ships:['cobra','cobra']},{ships:['lunar']}]}
 assert.equal(a.buildWhy(navy),'');assert.equal(a.buildPts(navy),240);assert.equal(a.fleetOf(navy).units.length,2)
 const wings=a.wings240({team:d,list:'incursion'})
 defect('no multi-unit Navy wing for Chaos',!wings.some(w=>w.list==='gothic'&&w.units.length>1))
 const gk={team:d,list:'banisher',cmd:false,units:[{ships:['gkstrike']}]}
 assert.equal(a.buildWhy(gk),'');assert.equal(a.buildPts(gk),165)
 assert(!wings.some(w=>w.list==='banisher')); console.log('XR04:88 · legal standalone, ineligible as ally')
}
if(process.argv.includes('--strict'))assert.equal(failures,0,'eligibility gaps remain')
