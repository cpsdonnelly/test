import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {UPS,upWhy,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
let count=0;for(const [k,v] of Object.entries(a.UPS)){if(v.cat!=='crew'||v.types)continue;const b={units:[{ships:[v.t==='xen'?'eclipse':'dictator']}],list:v.t==='xen'?'corsair':'gothic'};assert.match(a.upWhy(b,0,k),/Campaign/);assert.equal(a.upWhy(b,0,k,true),'',k);count++}assert.equal(count,9);assert.equal(a.upWhy({list:'craftworld',units:[{ships:['dragon4']}]},0,'aspect53'),'');console.log(count,'crew awards and Aspect Warriors')
