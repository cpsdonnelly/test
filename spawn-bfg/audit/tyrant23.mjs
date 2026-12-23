import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame('G newGame defaultBuild listOf LISTS buildPts UPS upWhy fitted1002 drawUps shipyard63'.split(' '))
Object.assign(globalThis,{pointer:{touch:false},bfgBench:{},bfgBoxes:[],spawnBox:v=>v})
a.newGame();const g=a.G
Object.assign(g,{auto:false,turn:1,phase:'build',atk:1})
for(const scen of ['raid','blockade']){
 g.scen=scen
 const fleets=[a.defaultBuild(0),a.defaultBuild(1)]
 for(const phone of [false,true])for(const team of [0,1])for(const explicit of [false,true]){
  Object.assign(canvas,phone?{width:390,height:765}:{width:1536,height:695});pointer.touch=phone
  const cls=team?'murder':'tyrant',list=team?'incursion':'gothic',u={ships:[cls]},B={...fleets[team],units:[u],cmd:false,adm:null}
  if(explicit)B.list=list;else delete B.list
  const BB=g.build={side:team,lists:fleets.slice(),up:0};BB.lists[team]=B
  const h={};a.shipyard63(h)
  const draw=()=>a.drawUps(phone,BB.up==null?null:{B,BB,j:0},h)
  const click=b=>{b.press.pressed=true;draw();b.press.pressed=false;draw()}
  assert.equal(a.listOf(B),a.LISTS[list]);draw();assert(h.uBg.text.includes('pts'))
  if(!team){
   const fit=(tab,item)=>{click(h.uTabs.find(b=>b.text?.startsWith(tab)));click(h.fitSlots.find(b=>b.text?.includes(item)&&!b.style.includes('display:none')))}
   assert.equal(a.buildPts(B),175);fit('FLANKS','45cm broadside');assert.equal(a.buildPts(B),185)
   fit('PROW','Nova cannon');assert.equal(a.buildPts(B),205)
   click(h.uDone);assert.equal(BB.up,null);BB.up=0;draw();assert(h.uBg.text.includes('+30 pts'))
   const w=a.fitted1002(B,u,0).weapons
   assert.equal(w.filter(q=>q.range===45).length,4);assert(w.some(q=>q.nova&&q.range===150))
   fit('PROW','Nova cannon');assert.equal(a.buildPts(B),185);fit('FLANKS','45cm broadside');assert.equal(a.buildPts(B),175)
  }
  click(h.uDone);assert.equal(BB.up,null)
 }
}
console.log('16 upgrade panels, including 8 Tyrant equip/reopen/profile/remove checks passed')
