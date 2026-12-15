import {reduce} from "./reduce371.mjs"
// node audit/service256.mjs · chart controls and real register codec, no persistent device or server
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const dir=fs.mkdtempSync('/tmp/service256-'), root=pathToFileURL(process.cwd()+'/').href
let data,seed=55,dice=[],a,g,id,session=0,tiles,done,presses=0
Math.random=()=>dice.length?(dice.shift()-.5)/6:((seed=seed*16807%2147483647)-1)/2147483646
Object.assign(globalThis,{canvas:{width:1280,height:720,safeArea:[0,0,1280,720]},time:{now:1},on(){},spawn:t=>t,having:()=>[],destroy(){},me:{name:'bench'},bfgBench:{},storage:{async read(){return data},async write(k,v){data=Buffer.from(v)}}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const copy=x=>JSON.parse(JSON.stringify(x)),R=()=>a.records[id],B=()=>g.build.lists[0]
async function reload(){let prev;if(a){await a.writes28;prev=copy(a.records)}const f=dir+'/'+(++session)+'.mjs';fs.writeFileSync(f,src+`\nexport {briefing375,LIMIT_,muster91,trim27,isEsc,fixAdm,records,readyLog,readFailure,LISTS,newGame,G,writes28,chart,defaultBuild,buildWhy,buildPts,bind27,muster,fleetOf,aftermath,plotStart,front,side91,double66,initiative66};export function boxes(){return (hud={sectorPanel:Array.from({length:24},()=>({}))}).sectorPanel}`);a=await import(f);await new Promise(r=>setTimeout(r,5));assert(a.readyLog&&!a.readFailure);if(prev)assert.deepEqual(a.records,prev)}
function tap(i=-1,match){let hit=false;globalThis.deckPress1046=t=>{if(t!==tiles[i])return false;assert(!hit);hit=true;if(match)assert.match(t.text,match);return true};a.chart(false);if(i>=0){assert(hit,id+': missing '+i);presses++}}
function enter(list){id=list;a.newGame();g=a.G;Object.assign(g,{phase:'build',scen:'fleet',auto:false,atk:0});done=false;g.build={lists:[a.defaultBuild(0,id,true),a.defaultBuild(1,a.side91(id)==='chaos'?'gothic':'incursion',true)],side:0,done:()=>done=true};tiles=a.boxes();tap(0,/SECTOR/);tap()}
async function launch(dest,dual=false){tap(5+dest);assert.equal(B().goal,dest);if(dual){tap(22,/DOUBLE/);assert(a.double66(B()))}tap(23);const b=B();if(R())reduce(a,g,b,R());const err=a.buildWhy(b);assert(!err,id+' '+err);assert(b.service);const prior=R()?.war91;Object.assign(g.build,{chart:90,picks91:prior&&!prior.verdict?prior.picks.slice():[]});tap();if(!prior||prior.verdict){tap(5);tap(6)}else if(!prior.verdict)assert.equal(g.build.picks91.length,2);tap(18,/MUSTER|START NEW WAR/);assert(done);g.service=id;if(dual)await a.initiative66(b,g.build.lists[1]);a.bind27(b);g.roster27=copy(b);const fleets=g.build.lists.map(v=>a.fleetOf(v));g.build=null;a.muster(fleets);for(const s of g.ships)s.unit.placed=true;g.phase='end';a.plotStart(b);assert.equal(g.dest,dest)}
function end(result='VICTORY'){g.result=result;a.aftermath(result==='VICTORY'?100:0,result==='DEFEAT'?100:0);assert(R().pending33)}
function resume(){if(g.build.notice33)tap(4,/CONTINUE/);tap(20,/RESUME/);tap(0);tap()}
function choose(re,rolls){for(let j=0;j<30;j++){tap();if(re.test(tiles[5].text)){dice=rolls;tap(5,re);assert.equal(dice.length,0,id+' '+tiles[5].text+' '+dice);return}tap(6,/CHANGE REQUEST/)}assert.fail(id+' missing '+re)}
try{
await reload();const ids=Object.keys(a.LISTS),awards=new Set(),expected={},bad=[]
for(const dest of [1,3,4,6]){
 for(const list of ids){if(bad.includes(list))continue;enter(list);if(R()){tap(7,/PASS/);resume()}
 try{await launch(dest)}catch(e){console.log('blocked',id,dest,e.message.slice(0,160));bad.push(id);continue}
 end();assert.equal(!!R().war91.verdict,dest===6);assert(R().own.includes(dest));if(dest===6){assert.equal(R().war91.verdict,'WON');awards.add(a.side91(id))}}
 await reload();console.log(dest,ids.length-bad.length,'paths',awards.size,'factions')
}
for(const list of ids.filter(k=>!bad.includes(k))){enter(list);const other={gothic:[3,3],greentide:[6,6],incursion:[4,4]}[list];if(other)choose(/ROLL · 1 OTHER 5\+$/, [5,...other]);else if(list==='explorator')choose(/1 REFIT 3\+$/, [3]);else choose(/ROLL · 1 REINF 2\+$/, [4]);if(g.appeals){tap(6,/NEXT SHIP/);tap();expected[list]=[tiles[5].text,R().pending33.chosen70]}else if(!other)assert.equal(R().grants25,1)}
await reload();console.log('choices',expected)
for(const list of ids.filter(k=>!bad.includes(k))){enter(list);if(expected[id]){const [label,ship]=expected[id];assert.equal(tiles[5].text,label);tap(5);const h=R().hulls[ship];if(id==='incursion')assert(h.grants55.includes(28));if(id==='gothic')assert(h.aids34.includes(6));if(id==='explorator')assert(h.earned.length)}assert(!R().pending33);resume();if(R().grants25){tap(13,/MAJOR/);tap(12,/REINFORCEMENTS/);tap(5,/pts/);assert.equal(R().extra25.length,1);assert.equal(R().grants25,0);tap(23);tap(0)}
 try{await launch(2)}catch(e){console.log('restart blocked',id,e.message.slice(0,180));bad.push(id);continue}assert.equal(R().war91.games,0);assert.deepEqual(R().own,[0]);if(id==='gothic')assert(g.ships.some(s=>s.company34));if(id==='incursion')assert(g.ships.some(s=>s.term55));end();assert.equal(R().turn,5)}
await reload();console.log('restart',ids.length-bad.length)
if(!bad.includes('greentide')){enter('greentide');tap(7,/PASS/);resume();assert(R().gifts55.includes(52));await launch(3,true);assert(g.second66!=null);const old=copy(R().own);end('DEFEAT');assert.deepEqual(R().own,old);assert.equal(R().rivals66.length,2);assert(!R().gifts55.includes(52));await reload();console.log('neutral',R().rivals66)}
console.log({session,presses,bad});assert.equal(awards.size,12);assert.deepEqual(bad,[])
}finally{fs.rmSync(dir,{recursive:true})}
