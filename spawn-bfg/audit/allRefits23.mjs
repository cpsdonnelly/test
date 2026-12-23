import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame('newGame G LISTS UPS CLASSES isEsc upWhy listOf drawUps shipyard63 buildPts'.split(' '))
Object.assign(globalThis,{pointer:{touch:false},bfgBench:{},bfgBoxes:[],spawnBox:v=>v})
a.newGame();const g=a.G
Object.assign(g,{auto:false,turn:1,phase:'build',atk:1})
const cases=new Set(),hulls=new Set(),failures=[]
let panels=0,slots=0,blank=0,skip=0
const h={};a.shipyard63(h)
for(const list of [null,null,...Object.keys(a.LISTS)].entries()){
 const [i,id]=list,team=i===1?1:0,L=a.listOf({team,list:id});g.scen=id?'fleet':'raid'
 for(const c of new Set(L.ships)){
  if(!a.CLASSES[c]){failures.push([id,c,'no class']);continue}
  const u={ships:Array(a.isEsc(c)?3:1).fill(c)},B={team,cmd:false,units:[u]};if(id)B.list=id
  const BB=g.build={side:team,lists:[],up:0};BB.lists[team]=B
  try{
   const opts=Object.keys(a.UPS).filter(k=>!a.upWhy(B,0,k))
   if(!opts.length){skip++;continue}
   
   for(const phone of [false,true]){
    pointer.touch=phone;Object.assign(canvas,phone?{width:390,height:699}:{width:1536,height:695});BB.category=null
    const draw=()=>a.drawUps(phone,BB.up==null?null:{B,BB,j:0},h)
    const press=b=>{assert(b);b.press.pressed=true;try{draw()}finally{b.press.pressed=false}draw()}
    draw();assert(h.uBg.text.includes('pts'));assert(!h.uBg.style.includes('display:none'))
    const item=c==='mars'&&opts.includes('aimKit')?'aimKit':opts.find(k=>a.UPS[k].cat===BB.category)||opts[0]
    for(const cat of new Set(opts.map(k=>a.UPS[k].cat))){BB.category=cat;draw();assert.equal(BB.category,cat)}
    BB.category=a.UPS[item].cat;draw();const button=()=>h.fitSlots.find(b=>!b.style.includes('display:none')&&b.text.includes(a.UPS[item].name))
    const before=a.buildPts(B);press(button());assert(u.up?.includes(item));press(h.uDone);assert.equal(BB.up,null);BB.up=0;BB.category=a.UPS[item].cat;draw();assert(button()?.text.includes('✓'));press(button());assert(!u.up?.includes(item));assert.equal(a.buildPts(B),before);slots++;panels++
   }
   if(!id)blank++;cases.add((id??team)+':'+c);hulls.add(c)
  }catch(e){failures.push([id,c,e.stack.split('\n').slice(0,3)])}
 }
}
console.log({lists:Object.keys(a.LISTS).length,panels,slots,blank,entries:cases.size,hulls:hulls.size,skip,errors:failures.length});console.log(failures.slice(0,10));assert.equal(failures.length,0)
