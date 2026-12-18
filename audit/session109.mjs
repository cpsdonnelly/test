import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {promote111} from '../promotion111.js'
const root=pathToFileURL(process.cwd()+'/').href
const dir=fs.mkdtempSync('/tmp/career-')
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{},storage:{async read(k){if(fs.existsSync(dir+'/'+k))return fs.readFileSync(dir+'/'+k)},async write(k,v){fs.writeFileSync(dir+'/'+k,v)}}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
let prior
for(let j=0;j<3;j++){
 const f=dir+'/'+j+'.mjs';fs.writeFileSync(f,src+'\nexport {records,readyLog,readFailure,saveService,LISTS,defaultBuild,newGame,G,buildWhy,buildPts}')
 const a=await import(f);await new Promise(r=>setTimeout(r,5));assert(a.readyLog&&!a.readFailure);a.newGame();Object.assign(a.G,{scen:'fleet',auto:false,atk:0});if(j)assert.deepEqual(a.records,prior);
 const keys=Object.keys(a.LISTS);for(const id of keys){const def=a.defaultBuild(0,id,true);assert(!a.buildWhy(def),id);const pts=a.buildPts(def);assert(pts>0&&pts<=1000,id);if(pts!==1000)console.log('UNDER TARGET',id,pts);const f=a.LISTS[id].fac||(a.LISTS[id].side?'chaos':'imperial');for(const [i,n] of [5,6,11,21,31,51].entries()){const p=promote111(f,n,id);assert.equal(p.tier,i);assert(p.title&&p.benefits&&!p.pts)}a.records[id]={renown:6+j,roster:def,pending33:{honours:id,trial:j}}}
 await a.saveService();prior=JSON.parse(JSON.stringify(a.records));console.log('session',j+1,keys.length,'presets')
}
fs.rmSync(dir,{recursive:true})
