// Campaign with automated combat, temporary storage, no forced combat results.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {citations} from '../citations.js'
import {step} from '../ribbons.js'
const dir=fs.mkdtempSync('/tmp/career249-'), root=pathToFileURL(process.cwd()+'/').href
const jobs=[],me={name:'bench'},owner={player:me},state=()=>owner.ribbons={flags:new Uint8Array(256),kills:new Uint32Array(5),factions:new Uint32Array(12),splitWins:true,next:0,watch:0}
Object.assign(globalThis,{canvas:{width:1280,height:720,safeArea:[0,0,1280,720]},time:{now:1},on(){},spawn(t){if(t.honours)jobs.push(t);return t},having:k=>k==='ribbons'?[owner]:k==='honours'?jobs:[],destroy(t){if(jobs.includes(t))jobs.splice(jobs.indexOf(t),1)},opened:()=>false,scenery(){},capture(){},project(){},me,bfgBench:{},storage:{async read(k){if(fs.existsSync(dir+'/'+k))return fs.readFileSync(dir+'/'+k)},async write(k,v){fs.writeFileSync(dir+'/'+k,v)}}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`).replace('=>typeof id===','=>id.units?id:typeof id===').replace("G.phase='setup';await swapLead73","G.auto=true;G.phase='setup';await swapLead73").replace('function finish(surrender) {','function finish(surrender) {G.auto=false;').replace('const ask =','const ask=async q=>true,ignoreAsk=')
let seed=29;Math.random=()=>((seed=seed*16807%2147483647)-1)/2147483646
async function open(j){const f=dir+'/'+j+'.mjs';fs.writeFileSync(f,src+`\nexport {trim27,ready27,registerShip,restore26,buildPhase,enlist253,records,readyLog,readFailure,LISTS,newGame,G,saveService,writes28,side91,side55,chart,defaultBuild,buildWhy,buildPts,fixAdm,bind27,muster,fleetOf,aftermath,appeals25,appealStep,resolve33,labels34,grade61,front,eligible34,fit55,allies34,perks111,refits49,clouds47,double66};export function boxes(){return (hud={sectorPanel:Array.from({length:24},()=>({}))}).sectorPanel}`);const a=await import(f);await new Promise(r=>setTimeout(r,10));assert(a.readyLog&&!a.readFailure);return a}
function setup(a,id,prev){a.newGame();let g=a.G;Object.assign(g,{phase:'build',scen:'fleet',auto:false,atk:0});let b=prev?structuredClone(prev):a.defaultBuild(0,id,true);if(prev)b.service=b.cmd=true;else {g.build={lists:[b],side:0};a.enlist253(b,true);assert(b.service)}a.fixAdm(b);let done=false;g.build={lists:[b,a.defaultBuild(1,id==='incursion'?'gothic':'incursion',true)],side:0,chart:90,picks91:[],done:()=>done=true};const boxes=a.boxes();function click(i){globalThis.deckPress1046=t=>t===boxes[i];a.chart(false);return boxes[i]?.text}return {g,b,click,start(){click(18);assert(done);g.service=id;a.bind27(b);g.roster27=structuredClone(b);const fleets=g.build.lists.map(v=>a.fleetOf(v));g.build=null;a.muster(fleets);for(const s of g.ships)s.unit.placed=true;g.phase='end'}}}
try{let a=await open(0);const ids=process.argv.slice(2);if(!ids.length)ids.push(...Object.keys(a.LISTS));let ix=1
for(const id of ids){for(let n=1;n<=60;n++){
 const R=a.records[id];if(R?.war91?.verdict){console.log('END',id,n-1,R.war91.verdict);break}
 const {g,b,click}=setup(a,id,R?.roster27);if(R?.pending33){g.build.chart=1;click(7);g.build.chart=90}
 if(R){for(const [j,u] of b.units.entries()){const r=R.hulls[a.registerShip(b,j,0)];if(!r?.types26||!r.damage)continue;const n=a.ready27(r).length;while(u.ships.length>n&&u.ships.length>1)a.trim27(b,j)}a.restore26(b);a.fixAdm(b)}
 // Try a smaller legal registered force, no extra hulls or waivers.
 if(R&&a.buildWhy(b)&&b.units.length<15){let best=null,points=-1;for(let mask=1;mask<2**b.units.length;mask++){const q=structuredClone(b);q.units=q.units.filter((u,j)=>mask>>j&1);q.adm=null;a.fixAdm(q);const v=a.buildPts(q);if(v>points&&!a.buildWhy(q)){best=q;points=v}}if(best){Object.assign(b,best);console.log('SUBSET',id,n,points)}}
 const err=a.buildWhy(b);if(err){console.log('HOLD',id,n,err);break}
 b.goal=a.front(b).find(i=>R?.rivals66.includes(i))??a.front(b)[0];click(18);const foe=g.build.lists[1];g.auto=false;globalThis.bfgMind=['heur','heur'];globalThis.bfgBench={left:1,lists:[b,foe]};await a.buildPhase();await new Promise(r=>setImmediate(r));const result=a.records[id];console.log(g.service,g.prompt?.title,globalThis.bfgBench.done,id,n,g.result,result?.turn,result?.war91?.games,g.phase);assert(globalThis.bfgBench.done&&result?.war91?.games===n);await a.writes28;const prior=JSON.parse(JSON.stringify(result));a=await open(ix++);assert.deepEqual(a.records[id],prior)
}}
}finally{fs.rmSync(dir,{recursive:true})}
