import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {trial,review583} from '../scenarios/trial559.mjs'
function load(id){
 const r=JSON.parse(readFileSync(`scenarios/data/${id}.json`))
 assert.throws(()=>trial(r),/unimplemented/);assert.throws(()=>review583({...r,approved:true}))
 return review583(r)
}
const b=load('30006-tv-bbgm-blockade-run'),c=load('40006-tv-bbgm-convoy')
const guard={id:'guard',side:'d',squadron:'S',points:500,x:30,y:60},runner={id:'runner',side:'a',points:750,x:90,y:105}
let placements=0,passages=0
for(let i=1;i<=6;i++){
 for(let j=1;j<=6;j++)assert.equal(b.choice(i,j),i===j?null:i>j?'a':'d')
 const third=Math.floor((i-1)/2),u={...guard,x:third*60+30},v={...u,id:'other'}
 for(let x=0;x<=180;x++){
  const deploy=()=>b.deploy([u,{...v,x},runner],{S:i})
  if(x>=third*60&&x<=(third+1)*60)assert.equal(deploy().groups.get('S'),third+1)
  else assert.throws(deploy,/third/)
  placements++
 }
 for(let y=0;y<=120;y++){
  if(y<45||y>75)assert.throws(()=>c.entry(i,y));else assert.deepEqual(c.entry(i,y),{edge:i<=3?'left':'right',x:i<=3?0:180,y})
 }
 // 0 pending / 1 arrived / 2 killed / 3 escaped / 4 wrong edge.
 for(let n=0;n<5**6;n++){
  const ships=Array.from({length:6},(_,j)=>{
   const k=Math.floor(n/5**j)%5
   return {id:'T'+j,squadron:j<3?'A':'B',entered:k?1:null,dead:k===2,exit:k===3?(i<=3?'right':'left'):k===4?'bottom':null}
  })
  for(const turn of [1,2]){
   const q=c.passage(i,60,turn,ships),done=ships.every(s=>s.exit||s.dead||(!s.entered&&turn===2)),count=ships.filter(s=>s.exit&&s.exit!=='bottom').length
   assert.equal(q.end,done);assert.equal(q.count,count);assert.equal(q.winner,done?(count>=2?'d':'a'):null)
   q.units.forEach((s,j)=>{assert.equal(s.dead,ships[j].dead||(!n&&turn===2));assert.equal(s.lost,!!n&&turn===2&&!ships[j].entered)})
   passages++
  }
 }
}
assert(b.battlezone('deepSpace')&&b.battlezone('outerReach')&&!b.battlezone('inner'))
assert.throws(()=>b.deploy([{...guard,y:61}],{S:1}));assert.throws(()=>b.deploy([{...runner,points:751}],{}))
assert.equal(b.result([guard,runner],7).end,false);assert.equal(b.result([guard,runner],8).end,true)
for(const s of [{dead:true},{disengaged:true}])assert.equal(b.result([{...guard,...s},runner],0).end,true)
const fleets=[guard,{...runner,exit:'top',crippled:true}]
const q=b.result(fleets,1);assert(q.end&&q.ledger[1].disengaged);assert.equal(q.bonus.a,187.5);assert.equal(q.winner,null)
for(const d of [187,187.5,188])assert.equal(b.result(fleets,1,{a:0,d}).winner,d===187?'a':d===188?'d':null)
assert.deepEqual(c.hand(3,[1,2,3,4,5,6]),[{kind:'ordnance',markers:1},{kind:'ordnance',markers:2},{kind:'ordnance',markers:3},{kind:'escort',max:120},{kind:'escort',ships:3},{kind:'capital',max:200}])
assert.throws(()=>c.hand(1,[1,2,3]));assert.throws(()=>c.payload([], 'torpedo',6));assert.throws(()=>c.payload(['fighter'],'cluster',1,['fighter','bomber']))
for(let n=1;n<=6;n++)assert.equal(c.payload(['torpedo'],'torpedo',n).strength,n+2)
for(let n=1;n<=3;n++)assert.equal(c.payload(['fighter'],'cluster',n,Array(n+1).fill('fighter')).countsAgainstBays,false)
const row=[30,60,90,120,150].map(x=>({x,id:String(x),y:30}))
assert.throws(()=>c.contacts([{id:'1',x:29,y:60}]));assert.throws(()=>c.contacts([...row,{x:30,y:59,id:'6'}]))
const m=c.contacts(row);assert.throws(()=>m.attackerStart([],false))
assert.deepEqual(m.move({x:0,y:60},{x:100,y:60}),[30,60,90].map(distance=>({id:String(distance),distance})))
assert.deepEqual(m.move({x:100,y:60},{x:0,y:60}),[]);assert.equal(m.visible().filter(s=>s.faceUp).length,3)
assert.deepEqual(m.endMovement(),['30','60','90']);assert.throws(()=>m.endMovement());assert.throws(()=>m.attackerStart(['30'],false))
assert.throws(()=>m.attackerStart(['120','150'],false));assert.deepEqual(m.attackerStart(['120','150'],true),['120','150'])
const cross=c.contacts(row);assert.equal(cross.move({x:0,y:30},{x:180,y:30})[2].distance,60)
console.log({placements,passages,choicePairs:36,entryCoordinates:726})
