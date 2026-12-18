import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {promote111} from '../promotion111.js'
const root=pathToFileURL(process.cwd()+'/').href
const dir=fs.mkdtempSync('/tmp/career-')
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{},storage:{async read(k){if(fs.existsSync(dir+'/'+k))return fs.readFileSync(dir+'/'+k)},async write(k,v){fs.writeFileSync(dir+'/'+k,v)}}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
for(let j=0;j<4;j++){
 const f=dir+'/'+j+'.mjs';fs.writeFileSync(f,src+'\nexport {records,readyLog,readFailure,saveService,LISTS,newGame,G,stash33,resume33,resolve33}')
 const a=await import(f);await new Promise(r=>setTimeout(r,10));assert(a.readyLog&&!a.readFailure);a.newGame();const g=a.G;Object.assign(g,{scen:'fleet',auto:false,atk:0});let n=0
 for(const id of ["hivefleet","vanguard4","gestating"]){
 const excluded=false;if(!j){g.service=id;g.campaignReport181='campaign '+id;const hulls={};a.records[id]={renown:11,hulls};g.appeals={rolls:[6,6],plans:[[2,0]],p:0,left:2,index:1,options:['A','B'].map(register=>({s:{register,name:register,cls:'edrone',brood173:['edrone','edrone'],faction:'tyranids',ups:[]},r:hulls[register]={earned:[],note:''}}))};a.stash33()}
 else{g.appeals=null;a.resume33(id);const r=a.records[id];if(j===3){assert(!g.appeals);assert(!r.pending33);for(const h of Object.values(r.hulls))assert.deepEqual(h.earned,["vanes62"])}else{assert.equal(g.appeals.index,j===1?1:0);assert.equal(g.appeals.options[g.appeals.index].s.brood173.length,2);assert.equal(g.appeals.left,excluded?2:3-j);assert(g.campaignReport181.startsWith('campaign '+id));a.resolve33('roll',()=>1);if(excluded)assert(g.campaignReport181.includes('no eligible refits'));else assert.equal(g.appeals?.left||0,2-j);if(j===1)assert.equal(g.appeals.options.length,1);a.stash33()}}
 n++}await a.saveService();console.log(j,n)
}fs.rmSync(dir,{recursive:true})
