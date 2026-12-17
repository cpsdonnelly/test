import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {promote111} from '../promotion111.js'
const root=pathToFileURL(process.cwd()+'/').href
const dir=fs.mkdtempSync('/tmp/career-')
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{},storage:{async read(k){if(fs.existsSync(dir+'/'+k))return fs.readFileSync(dir+'/'+k)},async write(k,v){fs.writeFileSync(dir+'/'+k,v)}}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
let prior,priorCosts
for(let j=0;j<3;j++){
 const f=dir+'/'+j+'.mjs';fs.writeFileSync(f,src+'\nexport {records,readyLog,readFailure,saveService,LISTS,defaultBuild,newGame,G,buildWhy,buildPts}')
 const a=await import(f);await new Promise(r=>setTimeout(r,5));assert(a.readyLog&&!a.readFailure);a.newGame();Object.assign(a.G,{scen:'fleet',auto:false,atk:0});if(j){assert.deepEqual(a.records,prior);for(const [id,cost] of Object.entries(priorCosts))assert.equal(a.buildPts(a.records[id].roster),cost,id);for(const id of ['bakka','armageddon']){const b=a.records[id].roster;assert(!a.buildWhy(b),a.buildWhy(b));console.log('restored',id,JSON.stringify(b.units.at(-1).ships))}}
 const keys=Object.keys(a.LISTS);for(const id of keys){const def=a.defaultBuild(0,id,true);assert(!a.buildWhy(def),id);const points=a.buildPts(def);if(points!==1000)console.log('preset delta',id,points);assert.equal(points,1000,id);const f=a.LISTS[id].fac||(a.LISTS[id].side?'chaos':'imperial');for(const [i,n] of [5,6,11,21,31,51].entries()){const p=promote111(f,n,id);assert.equal(p.tier,i);assert(p.title&&p.benefits&&!p.pts)}a.records[id]={renown:6+j,roster:def,pending33:{honours:id,trial:j}}}
 for(const [id,squad] of [['bakka',['nhavoc','viper','sword']],['armageddon',j===0?['falchion','falchion','sword']:['gladius','hunter']]]){
   const b=a.records[id].roster,u=b.units.find(u=>u.ships.includes('sword'));u.ships=squad;assert(!a.buildWhy(b),a.buildWhy(b));console.log(id,squad,a.buildPts(b));
 }
 priorCosts=Object.fromEntries(keys.map(id=>[id,a.buildPts(a.records[id].roster)]));await a.saveService();prior=JSON.parse(JSON.stringify(a.records));console.log('session',j+1,keys.length,'presets')
}
fs.rmSync(dir,{recursive:true})
