import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {chart,partners66,patrol238,raiders242,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function boxes(){return (hud={sectorPanel:Array.from({length:24},()=>({}))}).sectorPanel};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
for(const support66 of a.partners66){const pool=a.reservePool({list:'expedition',support66});console.log(support66,pool.length,pool.slice(14).join(','))}
const tiles=a.boxes();g.phase='build';canvas.safeArea=[0,0,390,699];let n=0;for(const support66 of a.partners66){const b=a.defaultBuild(0,'expedition',true);b.support66=support66;g.build={lists:[b],chart:2,side:0};const tap=i=>{globalThis.deckPress1046=t=>t===tiles[i];a.chart(true)};const pool=a.reservePool(b);for(const [j,c] of pool.entries()){if(j===14)tap(22);tap(7+j%14);assert.equal(b.units.pop().ships[0],c);n++}}console.log(n,'support picks')
for(const list of ['banisher','banishergk']){assert(!a.partners66.includes(list));assert.equal(a.reservePool({list:'expedition',support66:list}).length,0)}
