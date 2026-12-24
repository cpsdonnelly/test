// A squadron member that can't stay within 15cm may break away, and its player names the main body (XR p.43).
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame('G start586 pathFor moveRules sail undoMove regroup coherent canForm fwd'.split(' '))
const wait=async f=>{for(let i=0;i<20000&&!f();i++)await new Promise(r=>setImmediate(r));assert(f(),'stuck '+a.G.prompt?.title)}
const asked=[];let answers=[]
const until=async p=>{let done=false,e;p.then(()=>done=true,x=>{done=true;e=x});await wait(()=>{const q=a.G.prompt;if(q?.res){asked.push(q.title);q.res(answers.length?answers.shift():false)}return done});if(e)throw e}
a.start586(19,'');await wait(()=>a.G.phase==='move'&&!a.G.busy)
const g=a.G,[x,y,z]=g.ships.filter(s=>!s.team&&s.escort)
const set=(s,px,pz,yaw=Math.PI/2)=>{s.x=px;s.z=pz;s.yaw=yaw;s.moved=false;s.out=false}
g.terrain=[];g.blasts=[]
// in reach: a move that ends far away is refused
set(x,0,0);set(y,.5,1.2);set(z,.5,4)
x.moved=true
const R=a.moveRules(y),far=[y.x-R.max,y.z+.6]
assert(a.canForm(y,[x]),'y can reach x')
assert.equal(a.coherent(y,...far),Math.hypot(far[0]-x.x,far[1]-x.z)<=1.5)
// the first ship is taken back and moved elsewhere: the old answer must not be kept
x.x=-6;x.z=-4
assert(!a.canForm(y,[x]),'x moved away');assert(a.coherent(y,...far),'y may move freely')
// BACK keeps the ship where it is
let p=a.pathFor(y,...far);assert(p.valid);answers=[false];await until(a.sail(y,p))
assert(!y.moved&&!g.busy);assert.match(asked.at(-1),/Break formation/)
// BREAK, then group 2 (y) stays the squadron; the unmoved ship follows it
answers=[true,false];p=a.pathFor(y,...far);await until(a.sail(y,p))
assert.match(asked.at(-1),/Which group/);assert(y.moved);assert.notEqual(x.out,y.out);assert(!z.out)
const kept=[x,y].find(s=>!s.out),lost=[x,y].find(s=>s.out)
assert(a.coherent(z,kept.x,kept.z));assert(!a.canForm(z,[kept])||!a.coherent(z,lost.x,lost.z))
// the choice holds at the next turn even against a larger group, without asking again
z.x=lost.x+.8;z.z=lost.z;const n=asked.length;await until(a.regroup(0));assert.equal(asked.length,n);assert(!kept.out&&lost.out&&z.out)
// all together again: one squadron, no named body
for(const [i,s] of [x,y,z].entries())set(s,i,0);await until(a.regroup(0));assert(![x,y,z].some(s=>s.out||s.mainBody))
// split by losses between turns: the player is asked once
x.x=-6;answers=[true];await until(a.regroup(0));assert.equal(asked.length,n+1);assert.equal([x,y,z].filter(s=>s.out).length>0,true)
// taking the move back restores the squadron
for(const [i,s] of [x,y,z].entries())set(s,i,3+0*i);await until(a.regroup(0))
x.x=-6;x.z=-4;x.moved=true;y.moved=false;z.moved=false;answers=[true,true];await until(a.sail(y,a.pathFor(y,y.x-1,y.z)));assert(x.out||y.out);g.busy=false
if(g.undo){a.undoMove();assert(!x.out&&!y.out,'undo restores');}else console.log('no undo here')
console.log('squadron break ok')
