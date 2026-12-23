import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {referenceView} from '../scenarioInfo.js'
import {marks,tmarks} from '../board.js'
const a=await loadGame('G newGame musterUnit click writeMarks say record585 bookText23 assigned23 enemyRecord23 novaReady'.split(' '))
Object.assign(globalThis,{marks,tmarks,gpu:{writeBuffer(){}},pointer:{touch:true},bfgBench:{}})
a.newGame();const g=a.G
Object.assign(g,{scen:'fleet',auto:false,turn:3,phase:'move',actor:0,busy:false,sel:0,arcs:true,atk:0,fleets:[{list:'gothic'},{list:'incursion'}]})
const unit=(cls,team,name,x,z)=>{const u=a.musterUnit(g.fleets[team],team,{name,ships:[[cls,name]]});u.placed=true;const s=u.ships[0];Object.assign(s,{off:false,x,z,yaw:0});return s}
const m=unit('mars',0,'Revenge',0,1),q=unit('murder',1,'Grimskull',0,-.6)
for(const touch of [false,true]){
 pointer.touch=touch;const plan={s:m},head={s:m};for(const k of [null,plan,head]){
 g.plan=k===plan?k:null;g.head=k===head?k:null;a.click([0,-.6]);assert.equal(a.enemyRecord23(),q);assert.equal(g.sel,0);assert.equal(m.z,1);assert.equal(g.head,k===head?k:null);assert.equal(g.plan,k===plan?k:null);assert(!g.busy);a.click([0,-.6]);assert(!a.enemyRecord23())
 }}
g.plan=g.head=null
for(const phase of ['move','shoot']){
 g.phase=phase;const front=phase==='move'?24:8,base=phase==='move'?800:776
 a.writeMarks();assert.deepEqual([...marks.slice(front,front+4)],[6,6,6,0]);assert.deepEqual([...marks.slice(base,base+4)],[0,4.5,4.5,0]);assert.equal(marks[base+16],3);assert.equal(marks[base+20],15);assert.equal(marks[base+21],0)
 const nova=a.novaReady(m);nova.allround=true;nova.range=120;a.writeMarks();assert.deepEqual([...marks.slice(base+20,base+24)],[12,12,12,12]);nova.allround=false;nova.range=150
 m.crit.prow=1;a.writeMarks();assert.equal(marks[base+20],0);m.crit.prow=0
 m.weapons[1].fired=true;a.writeMarks();assert.equal(marks[base+1],0);assert.equal(marks[base+2],4.5);m.weapons[1].fired=false
 m.weapons.push({...m.weapons[1],range:30});a.writeMarks();assert.equal(marks[base+5],3);m.weapons.pop()
}
g.subQuest=5;g.marked=q;g.quest4=4;g.specialShip=m;g.ordos424=[{ord:'Malleus',n:17,deadline:6}];g.tasks750=[{k:2,label:'Secret target'},{k:3,label:'Enemy secret'}]
const api={make:b=>({...b}),area:[0,0,390,699],sound(){},hit:b=>b.text==='INFO'}
let view=referenceView(null,{name:'Battle',key:'fleet',place:'battle',where:'',assigned:a.assigned23},api)
for(const word of ['Vendetta','Grimskull','Revenge','Malleus','turn 6','Secret target'])assert(view.source.text.includes(word),word)
assert(!view.source.text.includes('Enemy secret'));assert(view.quote.text.length)
delete globalThis.bfgBench;g.dice=[{v:2,hit:true},{v:4,hit:true}];a.say('Grimskull · LOCK ON! 6 vs Ld 6','');g.log[0].sub='Re-roll misses';for(let i=0;i<10;i++)a.say('Ship '+i,'All ahead');assert.match(a.bookText23(),/LOCK ON! 6 vs Ld 6\n2✓  4✓\nRe-roll misses/);assert.match(a.bookText23(),/Ship 0/)
console.log('Orders & dice retained, INFO includes four assignments and no enemy secret, Mars 45/60+Nova 30–150, extra 30 and all-round 120, damaged and spent weapons, planned and unplanned enemy taps passed')
