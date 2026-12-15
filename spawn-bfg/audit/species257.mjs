// From claude256 harness: local functions only, no persistence or combat clock.
import fs from 'node:fs';import {pathToFileURL} from 'node:url';import assert from 'node:assert/strict'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/species257-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {navigation257,slaNear,terrHint,newGame,G,cmdLd,test111,upWhy,UPS,LISTS,crew257}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();const g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'move',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null],head:{path:{valid:true,pts:[[0,0],[1,0]]}}})
function hull(team,x,unit={ships:[]}){const s={team,x,z:0,unit,base:.16,cls:team?'murder':'scylla',faction:team?'chaos':'tyranids',name:'ship',hp:8,maxHp:8,ups:team?['slaanesh']:[],upUsed:{},crit:{},bridge:false,ld:7,weapons:[]};unit.ships.push(s);g.ships.push(s);return s}
const p=hull(0,0),m=hull(0,.3,p.unit),q=hull(1,1.8),r=hull(1,1.8)
let checks=0
for(const [x,low,off,pen] of [[1.8,false,false,1],[1.8001,false,false,0],[1,true,false,0],[1,false,true,0],[1.5,false,false,1]]){
 for(const t of [q,r])Object.assign(t,{x,low,off});assert.equal(a.slaNear(p),pen)
 for(const [faction,spd,ld,n] of [['tyranids',false,7,10],['imperial',false,8,8],['eldar',true,9,9]]){
 Object.assign(p,{faction,spd,ld});assert.equal(a.cmdLd(p),ld-pen)
 for(const [kind,order,dice] of [['rocks',null,2],['rocks','aaf',3],['rift',null,3]]){
 p.order=order;g.terrain=[{kind,x:.5,z:0,a:.25,b:.25,r:.25,angle:0,yaw:0}];const expected=n-pen-(kind==='rift'&&spd?2:0),text=a.terrHint(p)
 assert.ok(text.includes(`${dice}D6 ≤ Ld ${expected} `),text+' expected '+expected)
 for(const delta of [0,1]){const v=expected+delta,rolls=dice===2?[5,v-5]:[2,3,v-5];const result=await a.test111(p,'navigation',dice,()=>a.navigation257(p,kind==='rift'),false,()=>rolls.shift());assert.equal(result.ok,!delta);checks++}
 }
 }
}
console.log(checks,'navigation boundary rolls, 45 previews')
const marks=['khorne','nurgle','slaanesh','tzeentch','undiv'];let fits=0
for(const list of ['incursion','renegades','crusade13'])for(const k of marks){
 assert.equal(a.UPS[k].pts,k==='undiv'?25:15)
 for(const [ships,j,prior,ok] of [[['murder'],0,false,true],[['murder'],1,false,list==='crusade13'&&k!=='undiv'],[['idolator'],1,false,false],[['murder','murder'],1,false,false],[['murder'],1,true,false]]){
 const u={ships,up:[]},B={team:1,list,cmd:1,adm:{u:0,s:0},units:[{ships:['murder'],up:prior?[k]:[]},u]};const why=a.upWhy(B,j,k);assert.equal(!why,ok,JSON.stringify({list,j,ships,k,prior,why}));fits++
 }
}
console.log(fits,'Mark gate checks')
for(const list of ['harvest','dynasty'])for(const escort of [true,false])for(let i=1;i<=6;i++){assert.equal(a.LISTS[list].fac,'necrons');assert.equal(a.crew257({...p,faction:'necrons',escort},()=>i),null)}
console.log('Necron crew excluded: 2 lists × 2 recipient types × 6 supplied faces (returns before roll)')
