// node audit/muster253.mjs · local campaign toggle + chart regression checks
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const dir=fs.mkdtempSync('/tmp/muster253-'),root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720,safeArea:[0,0,1280,720]},time:{now:1},on(){},spawn:t=>t,having:()=>[],destroy(){},me:{name:'bench'},bfgBench:{},storage:{async read(){}}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
try{
const f=dir+'/test.mjs'
fs.writeFileSync(f,src+`\nexport {records,LISTS,newGame,G,defaultBuild,ownerFleet,buildWhy,buildPts,cmdOf,enlist253,chart,front};export function boxes(){return (hud={sectorPanel:Array.from({length:24},()=>({}))}).sectorPanel}`)
const a=await import(f);await new Promise(r=>setTimeout(r,10));a.newGame();Object.assign(a.G,{phase:'build',scen:'fleet',auto:false,atk:0})
function setup(b){a.G.build={lists:[b,a.defaultBuild(1,'incursion',true)],side:0};return b}
for(const id of Object.keys(a.LISTS)){
 const b=setup(a.defaultBuild(0,id,true));a.enlist253(b);assert(!a.buildWhy(b),id+': '+a.buildWhy(b))
}
for(const id of ['gothic','banishergk','kororvesh'])for(const owner of id==='banishergk'?[false]:[false,true]){
 const make=()=>setup(owner?a.ownerFleet(0,id):a.defaultBuild(0,id,true))
 for(const click of ['toggle','chart','front']){
  const b=make(),before=structuredClone(b),price=a.buildPts(b),paid=a.cmdOf(b).pts
  if(click==='toggle')a.enlist253(b)
  else {const boxes=a.boxes();a.G.build.chart=1;const n=click==='chart'?4:5+a.front(b)[0];globalThis.deckPress1046=t=>t===boxes[n];a.chart(false)}
  assert(b.service);assert.equal(a.cmdOf(b).pts,0);assert.equal(a.buildPts(b),1000);assert(!a.buildWhy(b));assert.deepEqual(a.G.build.lists[1],a.defaultBuild(1,'incursion',true))
  if(click==='toggle')console.log(id,owner?'owner':'full',price,'−',paid,'→',a.buildPts(b))
  a.enlist253(b);assert.deepEqual(b.units,before.units);assert.equal(a.buildPts(b),price)
 }
 for(const edit of [b=>b.units[0].up=['disc'],b=>b.adm.u=1,b=>b.units.pop(),b=>b.units[0].ids27=['custom']]){
  const b=make();edit(b);const old=structuredClone(b);a.enlist253(b);assert.deepEqual(b.units,old.units);assert.deepEqual(b.adm,old.adm)
 }
 const b=make();a.enlist253(b);b.units.pop();const old=structuredClone(b.units);a.enlist253(b);assert.deepEqual(b.units,old)
 const r=make(),initial=structuredClone(r.units);a.records[id]={roster27:structuredClone(r)};a.enlist253(r);assert.deepEqual(r.units,initial);delete a.records[id]
}
console.log('PASS',Object.keys(a.LISTS).length,'default lists + 5 presets across 3 enlistment paths')
}finally{fs.rmSync(dir,{recursive:true})}
