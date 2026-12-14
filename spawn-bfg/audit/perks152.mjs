import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src.replace('const ask =','const ask=async q=>globalThis.answerTest?globalThis.answerTest(q):true,unusedQuestion=')+`\nexport {UPS,kustom,upWhy,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
g.auto=false
for(const [l,h,ns] of [['incursion','murder',[0,1,1,2,2,3]],['kabal5','torture',[0,0,0,0,1,2]],['greentide','killkroozer',[0,1,1,2,3,3]],['kororvesh','taucustodian',[0,0,0,1,1,2]]]){
 const cls=a.CLASSES[h]?h:a.defaultBuild(0,l,true).units.find(u=>!a.isEsc(u.ships[0])).ships[0];const b={team:0,list:l,service:true,cmd:true,adm:{u:0,s:0},units:[0,1,2].map(()=>({ships:[cls],up:[]}))};a.records[l]={};let j=0
 for(const renown of [1,6,11,21,31,51]){a.records[l].renown=renown;await a.perks111(b);const fit=b.awards111;assert.equal(fit.length,ns[j++]);if(l==='kabal5')assert(fit.every(x=>x.j!==0));if(l==='kororvesh')assert(fit.every(x=>x.j===0));for(const x of fit){const U={name:'Trial',ships:[[cls,'Trial']],up:[],rankFits111:[x]};const t=a.musterUnit({list:l,units:[U]},0,U).ships[0];assert(t.ups.includes(x.k))}}
 console.log(l,cls,b.awards111.map(x=>x.k))}
for(const flag of [0,1,2])for(const ship of [0,1])for(const cls of ['killkroozer',Object.keys(a.CLASSES).find(k=>a.isEsc(k))]){
const b={team:0,list:'greentide',service:true,cmd:true,adm:{u:flag,s:ship},units:[0,1,2].map(()=>({ships:[cls,cls],up:[]}))};a.records.greentide={renown:51,perks111:['ks','kt','km']};await a.perks111(b);assert.deepEqual(b.awards111.map(x=>x.k),a.isEsc(cls)?['kt','km']:['ks','kt','km']);assert(b.awards111.every(x=>x.j===flag&&x.i===ship))}
console.log('12 boss placement cases passed')
for(const paid of [0,1,2,3])for(const renown of [21,31,51]){
const b={team:0,list:'kabal5',service:true,cmd:true,adm:{u:0,s:0},units:Array.from({length:6},(_,n)=>({ships:['fiend5'],up:n&&n<=paid?['dracon5']:[]}))};a.records.kabal5={renown,perks111:['dracon5','dracon5']};await a.perks111(b);assert.equal(b.awards111.length,Math.min(3-paid,renown===51?2:renown===31?1:0));assert.equal(a.records.kabal5.perks111.length,2);assert(b.awards111.every(x=>x.j>paid))}
console.log('12 mixed Dracon promotion cases passed')
for(const flag of [0,1,2])for(const offset of [0,1,2])for(const i of [0,1]){
 const b={team:0,list:'crusade13',service:true,cmd:true,adm:{u:flag,s:i},units:Array.from({length:3},()=>({ships:['murder','murder'],up:[]}))};const picks=['nurgle','khorne'];picks.splice(offset,0,'undiv');a.records.crusade13={renown:51,perks111:picks};await a.perks111(b);assert.equal(new Set(b.awards111.map(x=>x.j)).size,3);assert(b.awards111.some(x=>x.k==='undiv'&&x.j===flag&&x.i===i));b.units[(flag+1)%3].up=['nurgle'];await a.perks111(b);assert(!b.awards111.some(x=>x.k==='nurgle'));assert.equal(b.awards111.length,2)}
console.log('36 Chaos assignment checks passed')
for(const flag of [0,1,2]){
 const b={team:0,list:'crusade13',service:true,cmd:true,adm:{u:flag,s:0},units:Array.from({length:3},()=>({ships:['murder'],up:[]}))};a.records.crusade13={renown:51,perks111:['nurgle','khorne']};let chosen=false;globalThis.answerTest=q=>{if(q.yes==='KEEP')chosen=true;else assert(chosen);return true};await a.perks111(b);assert.equal(b.awards111.length,3);assert(b.awards111.some(x=>x.k==='undiv'&&x.j===flag))}
console.log('3 fresh promotions passed')
for(const [renown,limit,earned] of [[1,1,0],[6,1,1],[11,1,1],[21,2,2],[31,3,3],[51,3,3]])for(let paid=0;paid<=limit;paid++){
 const b={team:0,list:'greentide',service:true,cmd:true,adm:{u:0,s:0},units:[{ships:['killkroozer'],up:['kd','kg','kboss'].slice(0,paid)}]};a.records.greentide={renown,chief111:'Warboss',perks111:['kt','kp','km']};await a.perks111(b);assert.equal(b.awards111.length,Math.min(earned,limit-paid));assert.equal(a.records.greentide.perks111.length,3);b.units[0].ships=['grunt'];assert(a.upWhy(b,0,'ks'))}
console.log('17 mixed paid and rank cases')
globalThis.answerTest=null
for(const h of ['custodian','killkroozer'])for(const k of ['gunn','host','analyst','ace','disc','elite','aspect53','eng','trim']){
const b={team:0,list:'kororvesh',service:true,cmd:true,adm:{u:0,s:0},units:[{ships:[h],up:[]}]};a.records.kororvesh={renown:21,perks111:[k]};await a.perks111(b);assert.equal(b.awards111.length,Number(!['aspect53','eng','trim'].includes(k)&&(k!=='ace'||h==='custodian')));b.units[0].up=[k];await a.perks111(b);assert.equal(b.awards111.length,0)}
console.log('36 crew gates: carrier and synthetic no-bay control')
for(const fit of ['mineSwap','mine5','grav62']){
const b={team:0,list:'kororvesh',service:true,cmd:true,adm:{u:0,s:0},units:[{ships:['emissary'],up:[fit]}]};a.records.kororvesh={renown:21,perks111:['ace']};await a.perks111(b);assert.equal(b.awards111.length,0);b.units[0].up=[];await a.perks111(b);assert.equal(b.awards111.length,1)}
console.log('3 converted bay and restoration pairs')
for(const k of ['undiv','khorne','nurgle','slaanesh','tzeentch']){
 const b={team:0,list:'crusade13',cmd:true,adm:{u:0,s:0},units:[{ships:['murder'],up:[]},{ships:['murder'],up:[]}]};assert.equal(a.upWhy(b,0,k),'');assert.equal(!!a.upWhy(b,1,k),k==='undiv');b.units[1].up=[k];assert(a.upWhy(b,0,k));b.units[1].up=[];b.units[0].ships=['murder','murder'];assert(a.upWhy(b,0,k));b.units[0].ships=['iconoclast'];console.log(k,'escort rejection',a.upWhy(b,0,k));b.units[0].ships=['murder'];b.units[0].up=[k==='khorne'?'tzeentch':'khorne'];console.log('second mark rejection',a.upWhy(b,0,k))}
