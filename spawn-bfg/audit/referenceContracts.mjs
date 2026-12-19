// Non-modal INFO: same catalogue entry on either captain's machine and in solo.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import {loadGame} from './loadgame.mjs'
import {referenceView,sourceRecord,excerpt} from '../scenarioInfo.js'
import {sheetInfo} from '../sheetInfo.js'
const game=await loadGame(['sheets1399','SCENS'])
const root=pathToFileURL(process.cwd()+'/').href
const text=fs.readFileSync('online.js','utf8').replace(/^import .*?chronicle.*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/duel-reference-')
const path=dir+'/online.mjs'
fs.writeFileSync(path,text+`
export function references(h,build){
 sync1399(h,build)
 return deck1399.map(c=>{
  format1270=c.id
  const setup=current1278()
  const record=referenceSheet(setup)
  pick1391({online:setup})
  return [c,record,referenceSheet(current1278())]
 })
}
export function legacy(id){format1270=id;return referenceSheet(current1278()).k}
`)
const online=await import(path)
fs.rmSync(dir,{recursive:true})
let view,tap
const api={area:[0,0,350,650],make:q=>q,hit:b=>tap===b,sound(){}}
const missing=[],rulings=[]
for(const build of [false,true]){
 const all=online.references(game,build)
 assert.equal(all.length,Object.keys(game.SCENS).length+(build?Object.keys(sheetInfo).length:0))
 for(const [card,host,guest] of all){
  assert.equal(host.k,card.k);assert.equal(guest.k,card.k)
  const info=sourceRecord(card.k)
  assert.ok(info?.source,card.k)
  if(!info.victory||info.victory==='Not stated in the source'&&!info.ruling)missing.push(card.k)
  if(info.ruling)rulings.push(card.k)
  const request={key:card.k,name:card.name,place:'duel battle',where:'left:0;top:0;'}
  const tick=button=>{tap=button;view=referenceView(view,request,api)}
  tick(null);assert(!view.open);tick(view.button);assert(view.open)
  assert.equal(view.quote.text,excerpt(info));assert.equal(view.title.text,card.name)
  tick(view.close);assert(!view.open)
  tick(view.button);request.place='picker';tick(null);assert(!view.open)
 }
 console.log('source cards, both captains, open, dismiss and switch',all.length)
}
for(const id of [2,4,5,6])assert.equal(online.legacy(id),'clash')
assert.equal(online.legacy(1),'fleet')
assert.notEqual(sourceRecord('hidden').source,sourceRecord('convoy').source)
assert.match(excerpt(sourceRecord('convoy')),/100 victory points/)
assert.match(excerpt(sourceRecord('hidden')),/Convoy Marginal Win/)
console.log('unresolved',missing.length,missing.join(' '),'ledger rulings',rulings.length,rulings.join(' '))
