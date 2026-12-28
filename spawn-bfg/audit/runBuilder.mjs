/* The Gauntlet, Pelucidar and Hidden Convoy take their fleets from the fleet builder, within the printed limits (XR pp.94-96, 111). */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {keepChoices} from '../menuSteps.js'
globalThis.bfgBench={}
const a=await loadGame('G newGame scenarioPhase LIMIT_ buildWhy buildPts defaultBuild allowed236 LISTS LISTKEY fixAdm fieldsFor printedSide kindOf'.split(' '))
delete globalThis.bfgBench
const tick=()=>new Promise(r=>setImmediate(r)),wait=async(test,what)=>{for(let i=0;i<4000;i++){if(test())return;for(const w of a.waits?.splice(0)||[])w.res();await tick()}assert.fail(what+' · '+a.G.phase+' · '+a.G.prompt?.title)}
const fleet=(team,list,ships,cmd=false)=>{const b={team,list,cmd,rank:0,adm:null,units:ships.map(c=>({ships:[].concat(c)}))};if(cmd)a.fixAdm(b);return b}
const set=(scen,atk,holds)=>{a.newGame();Object.assign(a.G,{scen,atk,auto:false,holds517:holds});return a.G}
// points
for(let n=3;n<=10;n++){set('gauntlet',1,n);assert.equal(a.LIMIT_(0),100*Math.floor(n/2));assert.equal(a.LIMIT_(1),100*Math.ceil(n/2));for(const t of [0,1])assert.equal(a.buildWhy(a.defaultBuild(t)),'','starting fleet '+n+'/'+t)}
for(let n=2;n<=10;n++){set('hidden',1,n);assert.equal(a.LIMIT_(0),100*Math.floor(n/2));assert.equal(a.buildWhy(a.defaultBuild(0)),'')}
// the Gauntlet
{
 set('gauntlet',1,10);const why=(...x)=>a.buildWhy(fleet(...x))
 assert.equal(why(0,'gothic',['lunar',['cobra','cobra','cobra']]),'');assert.match(why(0,'gothic',['lunar','gothic']),/at most 1/);assert.match(why(0,'gothic',['mars']),/only/)
 assert.match(why(0,'armageddon',['smstrike']),/Marine|limit/);assert.match(why(0,'incursion',['murder']),/Navy/);assert.match(why(1,'greentide',['killkroozer']),/escorts/);assert.equal(why(1,'greentide',[Array(5).fill('ravager')]),'')
 assert.deepEqual(Object.keys(a.LISTS).filter(l=>a.allowed236(1,l)),['greentide']);assert.deepEqual(Object.keys(a.LISTS).filter(l=>a.allowed236(0,l)).sort(),['armageddon','bakka','bastion','gothic'])
}
// Pelucidar
for(const atk of [0,1]){
 set('pelu',atk);const d=1-atk,b=a.defaultBuild(d),why=(...x)=>a.buildWhy(fleet(d,...x))
 assert.equal(a.LIMIT_(d),1500);assert.equal(a.buildWhy(b),'');assert.equal(a.fieldsFor(1500-a.buildPts(b)),4,'the starting fleet leaves room for four');assert.deepEqual([-5,0,39,40,159,500].map(a.fieldsFor),[0,0,0,1,3,4])
 assert(why('gothic',['lunar','lunar',['cobra','cobra']],true));assert(why('gothic',['dauntless','lunar'],true));assert(why('gothic',Array(9).fill('dictator'),true),'over the limit')
 const o=a.defaultBuild(atk);assert.equal(o.list,'greentide');assert.equal(o.units.length,0);assert(!a.buildWhy(o))
}
// Hidden Convoy: the raiders pick a list, the dice pick the ships
for(const atk of [0,1]){set('hidden',atk,6);const b=a.defaultBuild(atk);assert.equal(b.list,atk?'incursion':'gothic');assert.equal(b.units.length,0);assert(!a.buildWhy(b));assert(a.buildWhy({...b,list:'vanguard4'}),'a list that cannot fill its rolls is refused')}
// a computer game and a campaign battle keep their own fleets
set('gauntlet',1,6);assert(a.printedSide(0));a.G.auto=true;assert(!a.printedSide(0));a.G.auto=false;a.G.sectorSlot={};assert(!a.printedSide(0));a.G.sectorSlot=null;globalThis.bfgBench={};assert(!a.printedSide(0));delete globalThis.bfgBench
// the whole way in: size, builder, battle
const asked=[]
async function open(scen,atk,edit){
 a.newGame();const g=a.G;globalThis.bfgScen=scen;globalThis.bfgAtk=atk;globalThis.bfgAuto=false
 const run=a.scenarioPhase();run.catch(e=>{throw e});await wait(()=>g.scenGo,'menu');Object.assign(g,{scen,atk});g.scenGo()
 asked.length=0
 if(scen!=='pelu'){await wait(()=>g.prompt,'size');assert.match(g.prompt.title,/6 capacity/);g.prompt.res(false);await wait(()=>/7 capacity/.test(g.prompt?.title),'seven');g.prompt.res(true)}
 await wait(()=>g.phase==='build'&&g.build?.done,'builder');assert(!g.prompt,'no more questions before the builder')
 for(const b of g.build.lists)assert(!a.buildWhy(b),scen+' starts legal: '+a.buildWhy(b))
 edit(g);for(const b of g.build.lists)assert(!a.buildWhy(b),a.buildWhy(b));g.build.done()
 await wait(()=>{const q=g.prompt;if(!g.ships.length&&q?.res){asked.push(q.title);q.res(/^Convoy/.test(q.title)?'alt':true)}return g.ships.length},'mustered')
 assert(asked.every(t=>/^Convoy · |^Pelucidar$/.test(t)),'only transports and minefields are asked for afterwards: '+asked);return g
}
{
 const g=await open('gauntlet',1,g=>{assert.equal(g.holds517,7);g.build.lists[0]=fleet(0,'gothic',['lunar',['cobra','cobra']])})
 const mine=g.ships.filter(s=>!s.team&&!s.transport).map(s=>s.cls).sort();assert.deepEqual(mine,['cobra','cobra','lunar'],'the player’s own fleet');assert.equal(g.fleets[0].list,'gothic')
}
{
 const g=await open('pelu',1,g=>{g.build.lists[0]=fleet(0,'armageddon',['mars','lunar','lunar','lunar'],true)})
 assert.deepEqual(g.ships.filter(s=>!s.team&&!s.fixed&&!s.mine).map(s=>s.cls).sort(),['lunar','lunar','lunar','mars'])
}
{
 const g=await open('hidden',1,g=>{assert.equal(g.holds517,7);g.build.lists[0]=fleet(0,'gothic',[['sword','sword','sword']]);g.build.lists[1].list='greentide'})
 assert.equal(g.ships.filter(s=>s.cls==='sword').length,3);assert.equal(g.fleets[1].list,'greentide');assert.equal(g.rolls517,5);assert(!g.ships.some(s=>s.team),'the raiders stay hidden')
 assert.equal(keepChoices(g,'hidden',1,0).holds517,7,'BACK keeps the size')
}
console.log('Gauntlet, Pelucidar and Hidden Convoy: fleets come from the builder, within the printed limits')
process.exit(0)
