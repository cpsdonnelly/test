import fs from 'node:fs'
import assert from 'node:assert/strict'
const s=fs.readFileSync('online.js','utf8'),[stage,end,boxes]=Function(s.slice(s.indexOf('function stageHull'),s.indexOf('function standard1397'))+';return [stageHull,endHull,hullBoxes]')()
for(let mode=1;mode<=5;mode++)for(const loss of [0,2,5,8]){
 const q={hp:5,max:6,pending:1};stage({books:[{online:{rules391:mode}}]},q,loss)
 assert.equal(q.hp,mode===5?Math.max(0,5-loss):5);assert.equal(boxes(q).split('X').length-1,mode===5?0:Math.min(loss,5));end(q);end(q);assert.equal(q.hp,Math.max(0,4-loss))
}
console.log('20 hull cases passed')
const {capture,project}=await import('../chronicle.js')
const track=Function(s.slice(s.indexOf('function duelDamageTrack'),s.indexOf('function snapshot(B,who)'))+';return duelDamageTrack')()
for(const mode of [1,2,3,4,5]){
 const ships=[{hp:8,max:8,pending:0},{hp:1,max:1,pending:0}],r={meta:ships.map((q,i)=>({cls:i?'infidel':'lunar',maxHp:q.max,team:i,name:'Test',size:[.3,.2,.9]})),snaps:[]}
 function frame(who){r.snaps.push({turn:1,who,log:[],...track(ships),ships:new Float32Array(ships.flatMap(q=>[0,0,0,q.hp,q.hp?9:0])),blasts:[]})}
 frame('Deployment');ships.forEach((q,i)=>stage({books:[{online:{rules391:mode}}]},q,i?1:3));frame('Movement');ships.forEach(end);frame('Fire · End phase')
 capture(r,{result:'Victory'},'FLEET DUEL','Test');const replay=project(JSON.parse(JSON.stringify(r.film)),{})
 assert.deepEqual(Array.from(replay.snaps[1].losses),mode===5?[0,0]:[3,1]);assert.equal(replay.snaps[1].pending,mode===5?0:4);assert.equal(replay.snaps[2].pending,0);assert.equal(replay.snaps[2].ships[3],5)
}
console.log('5 duel replay round trips passed')
const src=s.slice(s.indexOf('function hullLeftAfterOrders'),s.indexOf('\n}',s.indexOf('function tagLoss'))+2)
const [left,tag]=Function(src+';return [hullLeftAfterOrders,tagLoss]')()
for(let k=0;k<5;k++)for(const heldHull of [0,2,5]){
 const t={hp:5,pending:0,heldHull,finish:heldHull===5?1:-1}
 const n=Math.max(1,left(t));tag(t,k,n);t.pending+=n;tag(t,4,8)
 assert.equal(t.finish,heldHull===5?1:k)
 t.pending--;if(left(t)>0)t.finish=-1
 assert.equal(t.finish,heldHull===5?1:-1)
 tag(t,2,1);assert.equal(t.finish,heldHull===5?1:2)
}
console.log('15 lethal hit, overkill, brace and raid attribution cases passed')
const brace=Function(s.slice(s.indexOf('function braceHits'),s.indexOf('function hullLeftAfterOrders'))+';return braceHits')()
for(const heldHull of [0,1,2,3])for(let mask=0;mask<16;mask++){
 const q={hp:3,pending:0,heldHull,finish:heldHull===3?4:-1},through=[]
 for(let i=0;i<4;i++){tag(q,i,1);q.pending++;if(!(mask>>i&1))through.push(i)}
 let calls=0;const saved=brace(q,4,()=>mask>>calls++&1?4:3)
 assert.equal(calls,4);assert.equal(saved,4-through.length);assert.equal(q.finish,heldHull===3?4:through[2-heldHull]??-1)
}
console.log('64 brace and mixed weapon credit cases passed')
const mark=Function('snapshot','hullBoxes','seat','turn','time',s.slice(s.indexOf('function markSharedEnd'),s.indexOf('function duelDamageTrack'))+';return markSharedEnd')(B=>B.frame=track(B.ships),boxes,{online:{count:2}},1,{now:10})
for(const mode of [1,2,3,4,5]){
 const ship={hp:5,max:6,heldHull:mode===5?0:2,pending:2},B={ships:[ship],books:[{online:{rules391:mode}}]};mark(B)
 if(mode===5)assert(!B.frame);else{assert.equal(B.frame.pending,4);assert.equal(ship.endTrack,'■XXXX□');assert.equal(ship.trackUntil,12)}
 end(ship);assert.equal(ship.hp,mode===5?3:1)
}
console.log('shared End firing display and commit passed')
const trace=Function(s.slice(s.indexOf('function traceSplit'),s.indexOf('function braceHits'))+';return traceSplit')()
const shield=Function('radius','dist',s.slice(s.indexOf('function block106'),s.indexOf('function free208'))+';return block106')(()=>.2,(a,b)=>Math.hypot(a.x-b.x,a.z-b.z))
for(let mode=1;mode<=5;mode++)for(let mask=0;mask<16;mask++){
 const t={hp:8,max:8,x:0,z:0,shields:2,pending:0,brace54:true},B={ships:[t],books:[{online:{rules391:mode}}]},p={blocked:0,hits:0,saved:0},from={x:2,z:0}
 const fire=(n,split)=>{const stop=shield(B,t,from,n);if(split)trace(t,p,n-stop,stop);tag(t,0,n-stop);t.pending+=n-stop}
 fire(3,true);fire(1,false);fire(2,true);let i=0;t.pending-=brace(t,t.pending,()=>mask>>i++&1?4:3)
 assert.equal(p.blocked,2);assert.equal(p.hits,3);assert.equal(p.saved,(mask&1)+(mask>>2&1)+(mask>>3&1));const loss=3-p.saved+Number(!(mask&2));assert.equal(t.pending,loss);mark(B);end(t);assert.equal(t.hp,8-loss)
}
console.log('80 split shield/brace/commit cases passed')
{
 const r={meta:[{cls:'lunar',maxHp:8,team:0,name:'Test',size:[.3,.2,.9]}],snaps:[]}
 const row='Gold 1 · Split Ld 5/8 passed · 3 hits before saves · shields 1 · brace 2 · 1 through · Violet 5 · Split Ld 9/7 failed → nearest · 0 hits before saves · shields 2 · brace 0 · 0 through   /   End 1 · hull 1 : 0'
 for(const who of ['Deployment','Fire · End phase'])r.snaps.push({turn:1,who,log:[{line:who,sub:who==='Deployment'?'':row}],ships:new Float32Array([0,0,0,who==='Deployment'?8:7,9]),blasts:[]})
 capture(r,{result:'Victory'},'FLEET DUEL','Test');const data=JSON.stringify(r.film),f=JSON.parse(data),out=project(f,{}).snaps
 assert.equal(out[1].log[0].sub,'Shields 1 · Brace 2 · 1 through');assert.match(out[2].log[0].line,/nearest/);assert.equal(out[3].log[0].sub,'End 1 · hull 1 : 0');assert.equal(out[3].ships[3],7);assert.equal(JSON.stringify(f),data);console.log('two split dispatches, unchanged archive, one hull loss')
}
// Generate the actual live reports and feed them into the actual archive reader.
{
 const summarize=Function('B','splits1312','time','round1397','hits','stopped',s.slice(s.indexOf(' if(splits1312.size){'),s.indexOf(' if(priority67.size)')))
 for(const count of [1,2,5,6,9,10]){
  const B={units:[[],[]],log:'End 1 · hull 5 : 5 · CAP 0 · saved 10'}, splits=new Map()
  for(let i=0;i<count;i++){
   const team=i%2,j=i>>1,ship={team,j};B.units[team][j]=[ship]
   for(let bank=0;bank<2;bank++)splits.set({},{s:ship,test:i%3?6:12,ld:8,passed:!!(i%3),hits:bank+1,blocked:1,saved:bank})
  }
  summarize(B,splits,{now:0},()=>0,[5,5],0)
  const r={meta:[{cls:'lunar',maxHp:8,team:0,name:'Test',size:[.3,.2,.9]}],snaps:['Deployment','Fire · End phase'].map((who,i)=>({turn:1,who,log:[{line:who,sub:i?B.log:''}],ships:new Float32Array([0,0,0,8-i,9]),blasts:[]}))}
  capture(r,{result:'Draw'},'FLEET DUEL','Test');const frames=project(JSON.parse(JSON.stringify(r.film)),{}).snaps
  assert.equal(frames.length,count+3);assert.equal(B.splitPages.length,count+1)
  for(let i=0;i<count;i++){
   const row=frames[i+1].log[0],head=(i%2?'Violet ':'Gold ')+((i>>1)+1)+' · Split'
   assert(row.line.startsWith(head));assert(B.splitPages[i].startsWith(head));assert.equal(row.line.includes('nearest'),i%3===0);assert.equal(row.sub,'Shields 2 · Brace 1 · 2 through')
  }
  assert.equal(frames.at(-2).log[0].sub,'End 1 · hull 5 : 5 · CAP 0 · saved 10')
 }
 console.log('Duel to archive: six group counts, up to ten groups with two banks each')
}
