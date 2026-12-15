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
async function reload(){let prev;if(a){await a.writes28;prev=copy(a.records)}const f=dir+'/'+(++session)+'.mjs';fs.writeFileSync(f,src+`\nexport {settle91,defenceShop,records,readyLog,readFailure,LISTS,newGame,G,writes28,chart,defaultBuild,buildWhy,buildPts,bind27,muster,fleetOf,aftermath,plotStart,front,side91,double66,initiative66};export function boxes(){return (hud={sectorPanel:Array.from({length:24},()=>({}))}).sectorPanel}`);a=await import(f);await new Promise(r=>setTimeout(r,5));assert(a.readyLog&&!a.readFailure);if(prev)assert.deepEqual(a.records,prev)}
function tap(i=-1,match){let hit=false;globalThis.deckPress1046=t=>{if(t!==tiles[i])return false;assert(!hit);hit=true;if(match)assert.match(t.text,match);return true};a.chart(false);if(i>=0){assert(hit,id+': missing '+i);presses++}}
function enter(list){id=list;a.newGame();g=a.G;Object.assign(g,{phase:'build',scen:'fleet',auto:false,atk:0});done=false;g.build={lists:[a.defaultBuild(0,id,true),a.defaultBuild(1,a.side91(id)==='chaos'?'gothic':'incursion',true)],side:0,done:()=>done=true};tiles=a.boxes();tap(0,/SECTOR/);tap()}
await reload();for(const scen of ['assault','purge'])for(const who of ['dark','eldar']){enter('gothic');g.scen=scen;const w={games:2,picks:[who],enemy:'incursion',raiderRenown277:{[who]:25},bases:{[who]:3},rival:1,player:21};a.records.gothic={war91:w,renown:21,own:[0],rivals66:[6],hulls:{},turn:2};Object.assign(g.build,{chart:90,picks91:[who]});dice=[1];tap(19,/SEARCH/);assert.equal(g.build.target278,who);tap(18,/MUSTER/);assert(done,g.build.err91);assert.equal(g.target278,who);assert.equal(w.siege277.scen,scen);const b=g.build.lists[1],price=who==='dark'?275:200;assert(a.buildPts(b)+price<=1000);assert(w.outposts[who].kind);console.log(scen,b.list,a.buildPts(b),price);await reload()}fs.rmSync(dir,{recursive:true})
