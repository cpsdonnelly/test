// Offline paired bench: node bench.mjs <worldDir> <mindA> <mindB> <games> <seedPrefix> [listA,listB]
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
const [world,mA,mB,games='4',prefix='s',lists='gothic,incursion',startAt='0']=process.argv.slice(2)
process.chdir(world);if(process.env.SHARP)globalThis.bfgSharp=JSON.parse(process.env.SHARP)
const dir=mkdtempSync('/tmp/bfgb-'),root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'}})
let src=readFileSync('game.js','utf8').replace("=>typeof id===","=>id.units?id:typeof id===").replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
src=src.replace('const winName = (team) => {','const winName = (team) => { if(globalThis.bfgBench)return "SEAT"+team;').replace("function newGame() {","function newGame() { clock=0;")
writeFileSync(dir+'/a.mjs',src+`\nexport {LISTS,SCENS,buildWhy,buildPts,ownerFleet,defaultBuild,fixAdm,newGame,scenarioPhase,G};export function setup(g){G=g}`)
const a=await import(dir+'/a.mjs');rmSync(dir,{recursive:true})
const seed=s=>{let n=2166136261;for(let c of s)n=Math.imul(n^c.charCodeAt(0),16777619);return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
const copy=x=>JSON.parse(JSON.stringify(x)),[L0,L1]=lists.split(',')
let score=0,n=0;const pairs=[],margins=[];let cur=0,curm=0
for(let i=+startAt;i<+startAt+(+games);i++)for(const side of [0,1]){
 a.SCENS.fleet.limit=1000;a.setup({scen:'fleet',atk:0,auto:true})
 const lists=[a.defaultBuild(0,L0,true),a.defaultBuild(1,L1,true)].map(copy);lists.forEach((b,t)=>b.team=t)
 a.G.build={lists};Math.random=seed(prefix+'/'+i)
 const B=globalThis.bfgBench={scen:'fleet',left:1,lists,trials:[0,0]};globalThis.bfgAtk=0
 globalThis.bfgMind=side?[mB,mA]:[mA,mB]
 const t0=Date.now();a.newGame();await a.scenarioPhase();await new Promise(r=>setTimeout(r,0))
 if(!B.done)throw Error('unfinished '+a.G.phase+' '+a.G.turn)
 const m=/^SEAT([01]) WINS/.exec(a.G.result),r=m?Number(+m[1]===side):.5
 const g=B.games?.at(-1)||{};score+=r;n++;const mg=(side?g.vpChaos-g.vpImp:g.vpImp-g.vpChaos)||0;cur+=r;curm+=mg;if(side){pairs.push(cur/2);margins.push(curm/2);cur=0;curm=0}
 if(process.env.V)console.log(JSON.stringify({i,side,A:mA,res:r,result:a.G.result,turn:a.G.turn,sec:(Date.now()-t0)/1000,g}))
}
const st=v=>{const m=v.reduce((a,b)=>a+b,0)/v.length;return [m,Math.sqrt(v.reduce((a,b)=>a+(b-m)**2,0)/(v.length*(v.length-1)))]};const [sm,se]=st(pairs),[vm,ve]=st(margins);console.log('TOTAL',mA,'vs',mB,lists,score,'/',n,'score',(sm*100).toFixed(1)+'% ±'+(se*196).toFixed(1),'VP margin',vm.toFixed(1),'±',(ve*1.96).toFixed(1));writeFileSync(process.env.OUT||'/dev/null',JSON.stringify({pairs,margins}))
