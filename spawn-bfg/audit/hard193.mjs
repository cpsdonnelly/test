import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {mindOf,tuned193,W,UPS,upWhy,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
delete globalThis.bfgBench;g.auto=false;assert.equal(a.mindOf(1),'heur');g.hard193=true;assert.equal(a.mindOf(1),'sharp');assert.equal(a.mindOf(0),'heur');let n=0;for(const scen of Object.keys(a.SCENS))for(const atk of [0,1]){Object.assign(g,{scen,atk,sharpF:{0:{},1:{}}});for(const k of Object.keys(a.tuned193))if(/^[a-z]+$/.test(k)){for(const q of ['car','esc','lan','spd','rng','tor','prow','ecar','eesc','elan','espd','erng','etor','eprow'])g.sharpF[1][q]=0;assert(Number.isFinite(a.W(k,1)),k);n++}}g.auto=true;assert.equal(a.mindOf(1),'heur');console.log('pilot and weight checks',n)
