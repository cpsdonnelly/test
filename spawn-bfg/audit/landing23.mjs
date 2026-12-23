import {loadGame} from './loadgame.mjs'
import {reserveCard} from '../reserveCard.js'
import {edgeStrip,landingLayout,roomOnEdge} from '../landing23.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame('G newGame musterUnit click layout zonesOf land23 patrol76 purge76 reinforce return1353 charge102 callWave1044 patrol1071 corsairs871 entry1388 reinforce777 bringAlliedWing orkReinforcements beaconTurn holdBeacon'.split(' '))
const tick=()=>new Promise(r=>setImmediate(r))
function setup(scen,atk=1){a.newGame();const g=a.G;Object.assign(g,{scen,atk,auto:false,turn:3,phase:'enemy',busy:true,sel:-1,apZone:'Primary Biosphere',fleets:[{list:'gothic'},{list:'incursion'}]});return g}
function unit(cls='lunar',team=0,name='Lord Daros'){
 const u=a.musterUnit(a.G.fleets[team],team,{name,ships:[cls].flat().map(c=>[c,name])});u.reserve=true;return u
}
async function tap(job,u,sign=1){
 await tick();const g=a.G,D=g.dep
 assert(D?.landing,g.scen+' waiting for placement '+g.prompt?.title);assert.equal(g.phase,'deploy');assert.equal(D.pick,u)
 const Z=a.zonesOf(0,u)[0],side=!!Math.round(Math.sin(Z.yaw)),x=(Z.x0+Z.x1)/2,z=(Z.z0+Z.z1)/2
 a.click([0,0]);assert(!u.placed&&u.reserve);assert.equal(g.dep,D)
 const p=[x+(side?0:sign*(Z.x1-Z.x0)*.27),z+(side?sign*(Z.z1-Z.z0)*.27:0)]
 const L=a.layout(u,p);assert(L.ok,g.scen+' legal tap');a.click(p);await tick()
 assert(u.placed&&!u.reserve,g.scen);assert.equal(g.phase,'enemy');assert(g.busy);assert.equal(g.dep,null)
 for(const s of u.ships){assert(!s.off);assert(s.x>=Z.x0&&s.x<=Z.x1&&s.z>=Z.z0&&s.z<=Z.z1);assert.equal(s.yaw,Z.yaw)}
 const centre=k=>u.ships.reduce((n,s)=>n+s[k],0)/u.ships.length
 assert(Math.abs(centre(side?'z':'x')-p[side?1:0])<.01,g.scen);await job
}
for(let i=1;i<=6;i++)for(const sign of [-1,1]){
 const g=setup('purge'),u=unit(['cobra','sword','sword']);const rolls=[6,i];const job=a.patrol76(0,()=>rolls.shift());await tap(job,u,sign);assert(!rolls.length)
 assert.deepEqual(u.edge76,edgeStrip([2,0,0,1,1,3][i-1],9,6));assert.match(reserveCard(u),/2 × Sword/)
}
{
 const g=setup('purge'),u=unit();await a.patrol76(0,()=>1);assert(!u.placed&&u.reserve)
 g.terrain=[{kind:'planet',r:40,x:0,z:0}];await a.patrol76(0,()=>6);assert(!u.placed&&u.reserve&&g.dep==null)
}
{
 const g=setup('purge'),u=unit(),b=unit('mars',0,'Gorgon'),x=unit('murder',1,'Ruin');for(const q of [u,b,x])q.reserve=false
 g.defRolls=[3];const job=a.purge76();await tick();assert.match(g.prompt.manifest23,/Lunar-class/);assert.match(g.prompt.manifest23,/Port lances/);assert.match(g.prompt.manifest23,/Prow torpedoes/);g.prompt.res(false);await tick();assert.match(g.prompt.manifest23,/Mars/);g.prompt.res(true);await job;assert(!u.reserve&&b.reserve)
}
for(const scen of ['bait','parol132','rear','fan20201','fan20111']){
 const g=setup(scen,['fan20201','fan20111'].includes(scen)?0:1),u=unit(),job=a.reinforce(0);await tick();assert(g.prompt);g.prompt.res(true);await tick();assert(g.prompt);g.prompt.res(false);await tap(job,u);assert(u.ships[0].z< -4.8&&u.ships[0].x>=3)
}
const rand=Math.random;Math.random=()=>.95
{
 const g=setup('docks'),u=unit();g.dockPlanet={r:1,well:3};u.dockRole='reserve';await tap(a.reinforce(0),u)
}
{
 const g=setup('alien135'),u=unit();g.alien135=u;const job=a.bringAlliedWing();await tick();g.prompt.res(false);await tap(job,u);assert(u.ships[0].z>5)
}
{
 const g=setup('mach',0),u=unit('pk102');g.pk=u.ships[0];await tap(a.charge102(),u)
}
{
 const g=setup('pelu',0);g.turn=9;g.fleets[0].list='greentide';const job=a.orkReinforcements();await tick();await tap(job,g.units.at(-1))
}
{
 const g=setup('fan10102'),u=unit();g.turn=2;g.recon777=[{waves:[{}, {units:[u],cell:2,id:1}]}];await tap(a.reinforce777(0),u)
}
{
 const g=setup('fan30202'),u=unit();g.alarm1071=true;u.stand1071=true;await tap(a.patrol1071(0,()=>6),u)
}
{
 const g=setup('fan50202'),u=unit();u.ready1353=1;await tap(a.return1353(()=>1),u)
}
{
 const g=setup('fan60203'),u=unit();g.wave1044=1;u.wave1044=2;await tap(a.callWave1044(0,()=>6),u)
}
{
 const g=setup('fan90185',0),u=unit();g.turn=4;u.wave871=1;await tap(a.corsairs871(0),u)
}
{
 const g=setup('fan90102'),u=unit();u.ships[0].kr1388=1;await tap(a.entry1388(),u)
}
for(const scen of ['fan60031','fan80521']){
 const g=setup(scen,0),u=unit();g.beacons=[];const c=a.holdBeacon(0,[u],0,-6,1,'late');c.edge=0;c.late={groups:4,edge:'any'};await tap(a.beaconTurn(0),u);assert(c.done)
}
Math.random=rand
console.log('6 rolls × 2 off-centre placements, rejection and blockage, patrol manifest, 17 other entry routes passed. Governor uses preselected edge in this check.')
