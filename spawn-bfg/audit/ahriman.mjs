// Ahriman's Arrival, BFG Magazine 6 p.19-21: his powers, the two forces, the arrival and the subplots.
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {hordeHits,wrathGuns,bloodBond,bondKept,vanguardOf} from '../ahriman.js'
import {call71,enter71} from '../contacts.js'
const seq=v=>()=>v.shift()
assert.deepEqual(hordeHits(5,seq([3,4,5,6])),{dice:[4,5,6],hits:2})
const w=(fp,lance)=>({fp,lance}),guns=[w(10,0),w(10,0),w(0,4)]
assert.deepEqual(wrathGuns(guns,guns),[guns[0],guns[1]]);assert.deepEqual(wrathGuns(guns,[guns[2]]),[guns[2]])
const caps=[{},{},{bad:true}],bad=s=>!!s.bad
assert(bloodBond(caps,bad));assert.deepEqual(caps.map(s=>s.bonded),[true,true,false]);assert(!bloodBond(caps,bad));assert(!caps[0].bonded)
assert(bondKept(caps,bad));caps[0].bad=true;assert(!bondKept(caps,bad))
assert.deepEqual(vanguardOf([{pts:290},{pts:500},{pts:120},{pts:10}]).map(u=>u.pts),[290,10])
globalThis.bfgBench={}
const a=await loadGame('G UPS newGame musterUnit defaultBuild buildPts buildWhy cmdOf seatSorcerer sorcererTurn failedMe wrath loosen inBlast ldNow vp rerollOK crippled'.split(' '))
a.newGame();const g=a.G;Object.assign(g,{scen:'escalation',printed:'fan10231',atk:0,auto:true,turn:2,phase:'shoot',terrain:[],ships:[],units:[],waves:[],salvos:[],blasts:[],cmd:[null,null]})
g.build={lists:[]};const b=a.defaultBuild(0),n=a.defaultBuild(1);g.build.lists=[b,n]
assert.equal(a.buildWhy(b),'');assert.equal(a.buildWhy(n),'');assert.equal(a.cmdOf(b).title,'Ahriman');assert(a.buildPts(b)<=2000)
console.log('chaos',b.list,a.buildPts(b),b.units.map(u=>u.ships.join('+')).join(' · '),'| navy',n.list,a.buildPts(n),n.units.map(u=>u.ships.join('+')).join(' · '))
console.log('nova upgrades',Object.keys(a.UPS).filter(k=>/nova/i.test(k+a.UPS[k].name)).join())
g.fleets=[{list:b.list},{list:n.list}]
const make=(t,cls,x,z)=>{const s=a.musterUnit(g.fleets[t],t,{name:cls+g.ships.length,ships:[[cls,cls+g.ships.length]]}).ships[0];Object.assign(s,{x,z,yaw:0,off:false,dead:false,ld:8});s.unit.placed=true;return s}
const A=make(0,'murder',0,0),pal=make(0,'slaughter',2,0),foe=make(1,'lunar',-1.2,0),far=make(1,'lunar',-6,0)
g.cmd[0]={...a.cmdOf(b),ship:A};a.seatSorcerer()
assert(a.inBlast(foe)&&!a.inBlast(far)&&!a.inBlast(pal),'ward')
g.cmd[0].rerolls=0;a.sorcererTurn(0);assert.equal(g.cmd[0].rerolls,1)
let hp=A.hp;await a.failedMe(g.cmd[0],A);assert.equal(A.hp,hp-1)
/* abeam: his broadsides bear on the offender */
A.yaw=Math.PI/2;A.yaw=0;pal.x=0;pal.z=2;let shot=false
for(const yaw of [0,Math.PI/2]){A.yaw=yaw;pal.unit.chastened=pal.unit.forsaken=false;pal.hp=pal.maxHp;pal.dead=false;for(const q of A.weapons)q.fired=false;await a.failedMe(g.cmd[0],pal);g.cmd[0].horde=false;await a.wrath(0);if(pal.unit.chastened){shot=true;assert(A.weapons.some(q=>q.fired));assert.equal(a.ldNow(pal),9)}else assert(pal.unit.forsaken&&!a.rerollOK(0,pal))}
assert(shot,'he fired on his own')
g.cmd[0].horde=true;await a.loosen(far);assert.equal(g.cmd[0].horde,false)
A.hp=A.maxHp;pal.hp=pal.maxHp;pal.dead=false;const before=a.vp(1);pal.hp=1;assert(a.crippled(pal));assert(Math.abs(a.vp(1)-before-pal.pts*.75)<=1,'75% crippled')
/* the main fleet arrives without a roll on the edge its admiral picked */
const c={group:[{name:'u',ships:[{speed:20,faction:'chaos'}]}],due:2},q={ships:[],turn:1,roll71:[],contacts71:[[c],[]]},say=()=>{}
await call71(q,0,say,{ask:async m=>/edge/.test(m.title)&&!/signal/.test(m.title)?/North/.test(m.title):true,isAI:()=>false,random:()=>.5,showContact:()=>({})});assert.equal(c.edge,2)
q.turn=2;await enter71(q,0,{isAI:()=>true,ask:()=>{throw Error('asked')},d6:()=>1,say,layout:()=>({ok:true}),placeUnit(){},clearContact(){},moveContact(){}});assert.equal(c.group.length,0)
console.log('ahriman holds')
