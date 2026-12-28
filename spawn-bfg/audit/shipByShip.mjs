/* A squadron is ordered and braced as one, but may be placed one ship at a time (owner, 27 Dec); locked ships re-roll only their own dice. */
import assert from 'node:assert/strict'
import {checkCourse} from '../typedCourse.js'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={}
const a=await loadGame('mates formCheck regroup G newGame musterUnit deployAt aimPlace takeBack layout giveOrder canOrder braceChance fire gunDice crewFor canType typeMove placeSingly'.split(' '))
const wait=async(p,answer)=>{let done=false,e;p.then(()=>done=true,x=>{done=true;e=x});for(let i=0;i<200000&&!done;i++){const q=a.G.prompt;if(q?.res)q.res(answer(q));await new Promise(r=>setImmediate(r))}assert(done,'stuck '+a.G.prompt?.title);if(e)throw e}
const real=Math.random,roll=v=>{Math.random=()=>(v-.5)/6}
function battle(ships,cls='lunar'){
 globalThis.bfgBench={};a.newGame();const g=a.G
 Object.assign(g,{sel:0,phase:'move',actor:0,atk:0,scen:'fleet',auto:false,busy:false,ships:[],units:[],fleets:[],turn:2,first:0,mode:0,cmd:[null,null],terrain:[],waves:[],salvos:[],mines:[],blasts:[],failed:[false,false]})
 for(const team of [0,1]){const f={list:team?'despoilers':'gothic',units:[{name:'Unit '+team,ships:Array.from({length:ships},(_,i)=>[team?'murder':cls,team+' ship '+i])}]};g.fleets.push(f);a.musterUnit(f,team,f.units[0])}
 g.units.flatMap(u=>u.ships).forEach((s,i)=>{if(!g.ships.includes(s))g.ships.push(s);s.off=false;s.ld=8;s.x=s.team?1.5:0;s.z=(i%ships)*.9;s.yaw=0;s.moved=false;s.order=null})
 for(const u of g.units)u.placed=true
 return g
}
// orders and bracing: one check, one order for the squadron (XR p.43)
{
 const g=battle(2),[x,y]=g.units[0].ships;roll(2);await wait(a.giveOrder(x,'lock',true),()=>false);assert.equal(x.order+y.order,'locklock')
 assert(!a.canOrder(y),'and no second order')
 const h=battle(3),sq=h.units[0].ships,by=h.units[1];h.phase='enemy';h.actor=1;sq[1].order='lock';let asked=0
 await wait(a.braceChance(sq[0],by,4,null,'4D6'),q=>{asked++;assert(!q.alt,'no ship by ship');return true})
 assert.equal(asked,1);assert(sq.every(s=>s.braced&&!s.order),'brace replaces the orders of the entire squadron')
}
// lock on: only the locked ship's dice go again
{
 const dice=async order=>{const g=battle(2),[x,y]=g.units[0].ships,t=g.units[1].ships[0];g.units[1].ships[1].off=true;g.phase='shoot';x.order=order[0];y.order=order[1];roll(1);assert.equal(a.crewFor(x,t).length,2);await wait(a.fire(x,t),()=>false);return g.dice.filter(r=>r.retry).length+'/'+g.dice.length}
 const none=await dice([null,null]),one=await dice(['lock',null]),both=await dice(['lock','lock']),n=v=>+v.split('/')[0]
 assert.equal(n(none),0);assert.equal(both,both.split('/')[1]+'/'+both.split('/')[1]);assert(n(one)>0&&n(one)<n(both),one+' '+both)
}
// placing
{
 const g=battle(3),u=g.units[0];for(const s of u.ships)s.off=true;u.placed=false;g.phase='deploy';let placed=0
 const D=g.dep={step:'place',turn:0,pick:u,wait:()=>placed++}
 assert(!a.aimPlace(D,[0,4.5]).single,'off by default')
 a.placeSingly(true)
 const put=(x,z,yaw)=>{const L=a.aimPlace(D,[x,z]);if(L.ok)a.deployAt(D,{...L,yaw:yaw??L.yaw});return L}
 assert(put(0,4.8).ok);assert(!placed&&u.ships[0].off,'nothing is on the table yet')
 const far=put(3,4.8);assert(!far.ok&&far.apart,'over 15cm');assert(!put(.1,4.8).ok,'bases overlap')
 assert(put(1.2,5.2,.5).ok);a.takeBack(D);assert.equal(D.draft.spots.length,1)
 assert(put(1.2,5.2,.5).ok);assert(put(2.4,4.8).ok,'chained through the second ship')
 assert.equal(placed,1);assert(u.placed&&u.ships.every(s=>!s.off));assert.equal(u.ships[1].yaw,.5);assert.deepEqual(u.ships.map(s=>+s.x.toFixed(2)),[0,1.2,2.4])
}
// typed moves are offered with the setting off
{const g=battle(1),s=g.units[0].ships[0];assert(a.canType(s));a.typeMove(s);assert(g.head.typed)
 assert.equal(checkCourse(g.head,['20','R30','','','']),'');const p=g.head.path,turn=Math.abs(p.yaw-s.yaw)*180/Math.PI
 assert(Math.abs(Math.hypot(p.x-s.x,p.z-s.z)-2)<1e-6&&Math.abs(turn-30)<1e-6,'exactly 20cm, then 30 degrees')}
// a ship that failed to disengage is out of its squadron for good (XR p.38), even when it passes close by
{
 const g=battle(3),[x,y,z]=g.units[0].ships;x.solo=x.out=true;assert.deepEqual(a.mates(x),[x]);assert.deepEqual(a.mates(y),[y,z])
 x.moved=y.moved=true;x.x=y.x+.6;x.z=y.z;await a.formCheck(x);assert(x.out,'no rejoining')
 await a.regroup(0);assert(x.out&&!y.out&&!z.out)
}
Math.random=real
console.log('Squadrons: one order and one brace, Lock On dice, placing ship by ship, typed moves and ships that dropped out')
