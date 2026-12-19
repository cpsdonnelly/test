import fs from 'node:fs'
import assert from 'node:assert/strict'
import {clearingSide,windowFor} from '../duelClock.js'
const s=fs.readFileSync('online.js','utf8')
const slice=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
const code=slice('const stride1407=','function put1407(')+slice('function free208','function prompt208')
let cases=0
for(const mode of [1,2,3,4,5])for(const i of [0,1,2,3,4,5,6,7,8,9,10,11,19,29])for(const manual of [false,true]){
 const turn=(i+1)*(mode===5?4:2)
 const run=Function('turn','dist','radius','round1397','limit1407','clearingSide',code+';return {clear106,settle208,next(){turn++},slot1407}')(turn-1,(a,b)=>Math.abs(a.x-b.x),()=>.15,()=>i,()=>40,clearingSide)
 const B={manual208:true,log:'End',dice:()=>2,ships:[{x:0,team:0,hp:4},{x:10,team:1,hp:4}],blasts:Array.from({length:7},(_,x)=>({x})),books:[0,1].map(()=>({online:{count:turn,sweep208:new Uint16Array(70),extra1407:[]}}))}
 run.clear106(B);run.next();run.settle208(B)
 for(const j of [i%2,1-i%2]){
  const book=B.books[j].online
  assert.equal(windowFor(turn,mode,null,null,null,B.clear208)[1],1<<j)
  const put=(n,v)=>{const k=run.slot1407('sweep208',i*7+n);if(i<10){assert(k<0);book.sweep208[i*7+n]=v}else{assert.equal(k,(i-10)*212+205+n);book.extra1407[k]=v}}
  put(1,manual?3:0);run.settle208(B);assert.equal(clearingSide(B.clear208),j)
  put(0,1);run.settle208(B)
 }
 assert(!B.clear208);assert.deepEqual(B.blasts.map(m=>m.x),manual?[0,4,6]:[0,5,6]);cases++
}
console.log(cases,'duel end phases passed')
const draft=Function('clearingSide',slice('function markerDraft208','function prompt208')+';return markerDraft208')(clearingSide)
for(const at of [0,7,70,203])for(const step of [0,1]){
 const q={at,step,free:Array(9),picked:[4,0,2]},side=clearingSide(q),r={salt:55,foe:42,side}
 draft(q,r,side,5,true)
 const restored=(changes={},book=r)=>{const fresh={...q,picked:[],...changes};draft(fresh,structuredClone(book),side,5,false);return fresh.picked}
 assert.deepEqual(restored(),q.picked);assert.deepEqual(restored({at:at+14}),[]);assert.deepEqual(restored({step:1-step}),[]);assert.deepEqual(restored({free:Array(8)}),[]);assert.deepEqual(restored({},{...r,foe:43}),[]);assert.deepEqual(restored({},{...r,salt:56}),[]);draft(q,r,side,3,true);assert.deepEqual(r.draft208,[])
}
console.log('8 partial marker restores and stale guards passed')
// Exercise the real row buttons with more markers than a random battle may leave.
{
 const ui=slice(' const per=Math.min(7,Math.max(3,Math.floor((canvas.safeArea[2]-100)/36)))',' q.free.forEach((m,i)=>{if(q.picked.includes(i))')
 const render=Function('q','canvas','box',`const side=0,own=true,left=3,mid='',bot=()=>'',ice='',gold='';${ui};return pick`)
 let tested=0
 for(const width of [320,390,844])for(const total of [8,9,13,14,15,22,36]){
  const q={step:0,dice:[3,2],picked:[],free:Array(total)},canvas={safeArea:[0,0,width,330]}
  const rows=new Map(),press=id=>{rows.clear();return render(q,canvas,(key,text,style)=>{rows.set(key,{text,style});return key===id})}
  press('');const next=rows.get('more208'),pages=Number(next.text.split('/')[1].split(' ')[0]);let marker=0
  for(let page=1;page<=pages;page++){
   press('');assert.equal(rows.get('more208').text,`${page}/${pages} ›`);assert.equal(rows.get('more208').style,next.style)
   for(const [key,row] of [...rows])if(key.startsWith('marker208_')){assert.equal(+row.text,marker+1);assert.equal(press(key),marker++);tested++}
   press('more208')
  }
  assert.equal(marker,total);assert.equal(q.page,0)
 }
 console.log(tested,'number buttons across 21 simulated layouts passed')
}
{
 const body=slice(' const per=Math.min(7,Math.max(3,Math.floor((canvas.safeArea[2]-100)/36)))',' const p=h.tap186;if(p&&pick<0)')
 const render=Function('q','canvas','box','markerDraft208','logbook','h',`const side=0,own=true,left=2,n=4,mid='',bot=()=>'',ice='',gold='';${body}`)
 for(const width of [320,390,844]){
  const q={at:0,step:0,dice:[4,4],picked:[0,9],free:Array(15)},r={salt:42,foe:43,side:0}
  const press=id=>render(q,{safeArea:[0,0,width,330]},key=>key===id,draft,()=>r,{play(){}})
  const per=Math.min(7,Math.floor((width-100)/36));press('more208');press('marker208_'+(9-per));assert.deepEqual(q.picked,[0]);assert.equal(r.draft208.at(-1),0)
  while(q.page)press('more208');press('marker208_0');assert.deepEqual(q.picked,[]);assert.deepEqual(r.draft208,[])
 }
 console.log('Undo across pages and draft cleanup passed')
}
