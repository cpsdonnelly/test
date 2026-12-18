import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const {capture,project}=await import('../chronicle.js');let n=0
import {base253} from '../fittings253.js'
import {draw253} from '../fittings253.js'
for(const [cls,opts] of Object.entries({charybdis:['carrier5','fang','spine','acid','duct57','claw57','plasma2x gland3x','vanes62','shell62','vents62','cysts62'],scylla:['spore5','glands','nod57','acidS','discharge','cduct57','cclaw57','feed57','ctube57'],carnivore:['claws5','feedC57'],guardian:['guardT5','guard5'],prowler:['feed57','throat57']})){
 const variants=new Set();for(const fit of opts){
 const F={list:'hivefleet',units:[{name:cls,up:fit.split(' '),ships:[[cls,cls]]}]};a.musterUnit(F,0,F.units[0]);let s=g.ships.at(-1);a.placeUnit(s.unit,{spots:[{s,x:0,z:2}],yaw:0});let genes253=s.genes253;assert(s.thing.broodFit253?.genes===genes253&&genes253,fit);assert(!variants.has(genes253),cls+' '+fit);variants.add(genes253);let r={meta:[{cls,genes253,maxHp:s.maxHp,team:0,name:cls,size:s.thing.size}],snaps:[0,1].map(turn=>({turn,who:'TURN',log:[],ships:new Float32Array([turn,0,0,s.hp,9]),blasts:[]}))};capture(r,{result:'Victory'},'Fleet Battle',F.list);const m=project(JSON.parse(JSON.stringify(r.film)),{},a.CLASSES).meta[0];assert.deepEqual(draw253(m.cls,m.genes253).broodFit253,s.thing.broodFit253);n++
 } console.log(cls,[...variants])
} console.log('fitted organ and replay',n)
