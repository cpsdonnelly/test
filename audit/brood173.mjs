import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {upWhy,registerShip,premium29,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
let tests=0
for(const id of ['hivefleet','gestating','vanguard4'])for(let x=1;x<=6;x++)for(let y=1;y<=6;y++){
 const r={earned:[]},s={name:'test',cls:'charybdis',faction:'tyranids',ups:[]};g.service=id;g.campaignReport181='';g.appeals={rolls:[6,6],left:2,index:0,options:[{r,s}]};const rolls=[x,y];a.resolve33('roll',()=>rolls.shift());assert.equal(r.earned[0],['vanes62','sacs62','scream62','vents62','cysts62','shell62','mucous62','heal62','link62','tenacity62','drive62'][x+y-2]);assert(!g.appeals);tests++}
for(const id of ['harvest','dynasty'])for(let v=1;v<=6;v++){g.service=id;g.campaignReport181='';const r={damage:3};a.records[id]={hulls:{A:r},own:[],renown:11};g.appeals={plans:[[2,0]],p:0,options:[]};a.resolve33('roll',()=>v);assert.equal(r.damage,v>=4?1:3);tests++}
g.service='hivefleet';let r={earned:[]},s={cls:'edrone',brood173:['edrone','edrone'],name:'drones',faction:'tyranids',ups:[]};g.appeals={rolls:[6],left:1,index:0,options:[{r,s}]};let rolls=[3,4,1,1];a.resolve33('roll',()=>rolls.shift());assert.deepEqual(r.earned,['vanes62']);console.log(tests,'biomorph and Necron cases + escort reroll')
g.auto=false;for(const cls of ['edrone','charybdis']){
 const esc=cls==='edrone',id='hivefleet',b={list:id,team:0,service:true,units:[{ships:esc?[cls,cls,cls]:[cls],up:[]}]};const R=a.records[id]={renown:1,hulls:{},own:[]};const key=a.registerShip(b,0,0);R.hulls[key]={earned:['vanes62'],ld:7};assert.equal(a.premium29(b,0),esc?15:10);assert(a.upWhy(b,0,'vanes62'));if(esc)assert(a.upWhy(b,0,'link62'));const F=a.fleetOf(b);const u=a.musterUnit(F,0,F.units[0]);for(const s of u.ships){assert.equal(s.speed,a.CLASSES[cls].speed+5);assert(s.ups.includes('vanes62'))}console.log(cls,u.ships.length,'earned speed and cap')}
