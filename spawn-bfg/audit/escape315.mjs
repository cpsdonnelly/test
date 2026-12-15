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
async function reload(){let prev;if(a){await a.writes28;prev=copy(a.records)}const f=dir+'/'+(++session)+'.mjs';fs.writeFileSync(f,src+`\nexport {records,readyLog,readFailure,LISTS,newGame,G,writes28,chart,defaultBuild,buildWhy,buildPts,bind27,muster,fleetOf,aftermath,plotStart,front,side91,double66,initiative66};export function boxes(){return (hud={sectorPanel:Array.from({length:24},()=>({}))}).sectorPanel}`);a=await import(f);await new Promise(r=>setTimeout(r,5));assert(a.readyLog&&!a.readFailure);if(prev)assert.deepEqual(a.records,prev)}
function tap(i=-1,match){let hit=false;globalThis.deckPress1046=t=>{if(t!==tiles[i])return false;assert(!hit);hit=true;if(match)assert.match(t.text,match);return true};a.chart(false);if(i>=0){assert(hit,id+': missing '+i);presses++}}
function enter(list){id=list;a.newGame();g=a.G;Object.assign(g,{phase:'build',scen:'fleet',auto:false,atk:0});done=false;g.build={lists:[a.defaultBuild(0,id,true),a.defaultBuild(1,a.side91(id)==='chaos'?'gothic':'incursion',true)],side:0,done:()=>done=true};tiles=a.boxes();tap(0,/SECTOR/);tap()}
await reload();for(const list of ['gothic','crusade']){enter(list);B().service=true;const kind=list==='gothic'?'Ramilies':'Fortress-monastery';const r=a.records[list]={own:[0,3],renown:31,rivals66:[6],hulls:{},turn:1,bases295:{kind,posts:[{kind,known:true}]}};g.build.chart=1;tap(19,/STATIONS/);tap(7,/STAY/);assert(r.bases295.posts[0].known);tap(19,/STATIONS/);tap(6,/RISK/);assert(!r.bases295.posts[0].known);await reload();assert(!a.records[list].bases295.posts[0].known);console.log(list,'stay, relocate and reload')}
fs.rmSync(dir,{recursive:true})
