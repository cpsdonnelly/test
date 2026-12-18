import {reduce} from './reduce371.mjs'
// node audit/career565.mjs · staged results; no account writes or AI battles
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {citations} from '../citations.js'
import {step} from '../ribbons.js'
const dir=fs.mkdtempSync('/tmp/career565-'), root=pathToFileURL(process.cwd()+'/').href
const jobs=[],me={name:'bench'},owner={player:me},state=()=>owner.ribbons={flags:new Uint8Array(256),kills:new Uint32Array(5),factions:new Uint32Array(12),splitWins:true,next:0,watch:0}
Object.assign(globalThis,{canvas:{width:1280,height:720,safeArea:[0,0,1280,720]},time:{now:1},on(){},spawn(t){if(t.honours)jobs.push(t);return t},having:k=>k==='ribbons'?[owner]:k==='honours'?jobs:[],destroy(t){if(jobs.includes(t))jobs.splice(jobs.indexOf(t),1)},opened:()=>false,scenery(){},capture(){},project(){},me,bfgBench:{},storage:{async read(k){if(fs.existsSync(dir+'/'+k))return fs.readFileSync(dir+'/'+k)},async write(k,v){fs.writeFileSync(dir+'/'+k,v)}}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
let seed=29;Math.random=()=>((seed=seed*16807%2147483647)-1)/2147483646
async function open(j){const f=dir+'/'+j+'.mjs';fs.writeFileSync(f,src+`\nexport {resume33,briefing375,territory370,LIMIT_,muster91,isEsc,trim27,ready27,registerShip,restore26,enlist253,records,readyLog,readFailure,LISTS,newGame,G,saveService,writes28,side91,side55,chart,defaultBuild,buildWhy,buildPts,fixAdm,bind27,muster,fleetOf,aftermath,appeals25,appealStep,resolve33,labels34,grade61,front,eligible34,fit55,allies34,perks111,refits49,clouds47,double66};export function boxes(){return (hud={sectorPanel:Array.from({length:24},()=>({}))}).sectorPanel}`);const a=await import(f);await new Promise(r=>setTimeout(r,10));assert(a.readyLog&&!a.readFailure);return a}
function setup(a,id,prev){a.newGame();let g=a.G;Object.assign(g,{phase:'build',scen:'fleet',auto:false,atk:0});let b=prev?structuredClone(prev):a.defaultBuild(0,id,true);if(prev)b.service=b.cmd=true;else {g.build={lists:[b],side:0};a.enlist253(b,true);assert(b.service)}a.fixAdm(b);let done=false;g.build={lists:[b,a.defaultBuild(1,id==='incursion'?'gothic':'incursion',true)],side:0,chart:90,picks91:[],done:()=>done=true};const boxes=a.boxes();function click(i){globalThis.deckPress1046=t=>t===boxes[i];a.chart(false);return boxes[i]?.text}return {g,b,click,start:async()=>{if(a.records[id])reduce(a,g,b,a.records[id]);for(const f of g.build.lists)assert(!a.buildWhy(f),f.list+' '+a.buildWhy(f));if(a.records[id]?.gifts55?.includes(23)){click(18);await new Promise(r=>setImmediate(r))}click(18);assert(done,id+' '+g.build.err91); g.service=id;a.bind27(b);g.roster27=structuredClone(b);const fleets=g.build.lists.map(v=>a.fleetOf(v));g.build=null;a.muster(fleets);for(const s of g.ships)s.unit.placed=true;g.phase='end'}}}
const issues=[]
function checkPlans(a,id){let checks=0;const {g}=setup(a,id);g.service=id
 for(const renown of [1,10,11,30,31,50,51]){
  const max=renown<11?1:renown<31?2:renown<51?3:4,other=!!a.side55()||['gothic','armageddon','bakka','bastion'].includes(id)
  const t=a.appeals25({renown},[{}]);assert.equal(t.max,max)
  const stations=t.plans.filter(p=>p[3]);assert.equal(!!stations.length,renown>=11&&['gothic','armageddon','bakka','bastion','crusade','corsair','craftworld','kabal5'].includes(id));for(const [x,y,z] of stations)assert(x+y+z+1<=max&&x<=2&&y<=2&&z<=2)
  for(let i=0;i<=2;i++)for(let j=0;j<=2;j++)for(let k=0;k<=2;k++){
   assert.equal(t.plans.some(([x,y,z=0,station])=>!station&&x===i&&y===j&&z===k),i+j+k>0&&i+j+k<=max&&(!k||other));checks++
  }
 }return checks
}
try{
let a=await open(0);const ids=Object.keys(a.LISTS),awards=new Set();state()
console.log('plan checks',ids.reduce((n,id)=>n+checkPlans(a,id),0),ids.join(','))
// Drive every Other roll and assign its recipients; inspect fitted next fleet, not just names.
for(const [id,off] of [['gothic',0],['incursion',20],['greentide',40]])for(let d=2;d<=12;d++){
 const k=d+off;delete a.records[id];const {g,b,start}=setup(a,id);await start();const R=a.records[id];R.own=[0,1];R.grades61={0:'Civilised',1:'Uninhabited'};R.renown=20;R.roster27=b;R.origin31=structuredClone(b)
 let opts=g.ships.filter(s=>s.register&&!s.escort).map(s=>({s,r:R.hulls[s.register]={earned:[],ld:s.ld}}));let t=g.appeals=a.appeals25(R,opts);t.hulks61=1;t.p=t.plans.findIndex(([n,m,o,station])=>!station&&!n&&!m&&o===1);assert(t.p>=0);g.campaignReport181='';const dice=[5,Math.min(6,d-1),Math.max(1,d-6)];a.appealStep('go',()=>dice.shift()||3);if(!(R.aids34||R.gifts55)?.includes(k)){issues.push([k,'not eligible in preset',g.campaignReport181]);continue}
 for(let i=0;i<10&&g.appeals;i++){assert(R.pending33);a.resume33(id);a.labels34(g.appeals);a.appealStep('go')};assert(!g.appeals)
 await a.writes28;const next=setup(a,id,R.roster27);await next.start();const fleet=next.g.ships.filter(s=>!s.team),any=f=>fleet.some(f),count=f=>fleet.filter(f).length
 if(k===7){const q=fleet.find(s=>s.hawk34);assert(q.weapons.some(w=>w.bays&&w.name==='Thunderhawks'));const orig=opts.find(v=>v.s.register===q.register).s;assert.equal(q.weapons.find(w=>w.bays).bays,Math.ceil(orig.weapons.find(w=>w.bays).bays/2))}
 if(k===32){const q=next.g.wake55;q.x=q.z=0;q.off=false;const e={team:1,x:1.49,z:0};assert.equal(a.clouds47(e),1);e.x=1.51;assert.equal(a.clouds47(e),0)}
 if(k===52){[next.b.goal,next.b.second66]=a.front(next.b);assert(a.double66(next.b))}
 if(k===11){next.g.build={lists:[next.b,a.defaultBuild(1,'incursion',true)]};assert.match(a.buildWhy(next.g.build.lists[1]),/reduce enemy/)}
 const test={2:any(s=>s.cls==='smbarge'),3:count(s=>s.cls==='smstrike')===2,4:count(s=>s.cls==='smstrike')===1,5:count(s=>s.company34)===2,6:any(s=>s.company34),7:any(s=>s.hawk34),8:any(s=>s.torp34),9:any(s=>s.guard34),10:any(s=>s.training34),11:R.cut11===90,12:R.cut12===90,22:any(s=>s.curse55),23:R.gifts55?.includes(23),24:any(s=>s.warp55),25:any(s=>s.cmd?.title==='Chaos Lord'),26:any(s=>s.faction==='marines'),27:any(s=>s.veteran55),28:any(s=>s.term55),29:any(s=>s.boardTorp),30:any(s=>s.daemon66),31:any(s=>s.veil55),32:!!next.g.wake55,42:Object.values(R.hulls).some(r=>r.mek66&&r.earned.length),43:R.trades61===1&&a.grade61(R,0)==='Agri',44:any(s=>s.ups?.includes('kp')),45:Object.values(R.hulls).some(r=>r.bonus61?.length),46:any(s=>s.cmd?.title==='Warboss'),47:any(s=>s.veteran55),48:any(s=>s.ups?.includes('kboss')),49:count(s=>s.veteran55)===2,50:R.gifts55?.includes(50),51:a.grade61(R,1)==='Agri',52:R.gifts55?.includes(52)};if(!test[k])issues.push([k,'inspect',g.campaignReport181]);delete a.records[id]
}
console.log('Other probes',issues);for(const id of ids)delete a.records[id];await a.saveService()
const config=fs.readFileSync('world.config.yaml','utf8');let prior={};const paths={};let successes=0
for(let j=1;j<=5;j++){
 a=await open(j);assert.deepEqual(a.records,prior)
 for(const id of ids){let R=a.records[id];if(R?.war91.verdict&& !R.pending33)continue
 const {g,b,start,click}=setup(a,id,R?.roster27);const r=state();const name='campaign_'+a.side91(id),slot=citations.indexOf(name);assert(slot>=0&&config.includes(name+':'))
 if(R?.pending33){g.build.chart=1;assert.match(a.buildWhy(b),/appeals/);click(7);assert(!R.pending33);g.build.chart=90}
 if(R?.war91.verdict){const old=R.turn;await start();assert.equal(R.turn,old);assert.equal(R.war91.games,0);assert.deepEqual(R.own,[0]);successes++;continue}
 let error=a.buildWhy(b);if(j===1&&['gothic','banishergk','kororvesh'].includes(id)){
  assert.equal(a.buildPts(b),1000,id)
 }
 if(j===1)assert(!error,id+' '+error)
 b.goal=[1,3,4,6][j-1]
 console.log('enter',id,j,error)
 await start();R=a.records[id];assert.equal(g.location375,b.goal,id);g.dest=g.location375;assert(a.front(b).includes(g.dest));(paths[id]??=[]).push(g.dest);g.result='VICTORY';delete globalThis.bfgBench;a.aftermath(100,0);globalThis.bfgBench={};assert(R.pending33);assert.equal(R.war91.games,j);assert.equal(r.flags[slot],Number(j===4));if(j===4){assert.equal(R.war91.verdict,'WON');time.now+=40;step();assert.equal(jobs[0].honours.name,name);jobs[0].honours.done=true;step();assert.equal(r.flags[slot],3);awards.add(name)}
 }
 await a.writes28;prior=JSON.parse(JSON.stringify(a.records));console.log('session',j,'awards',awards.size,'restarted',successes);if(successes===ids.length)break
}
console.log([...awards]);assert.equal(successes,ids.length);assert.equal(issues.length,0);assert.equal(awards.size,12)
}finally{fs.rmSync(dir,{recursive:true})}
