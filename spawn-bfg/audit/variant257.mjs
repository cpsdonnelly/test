import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {price46,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const {capture,project}=await import('../chronicle.js');let n=0
import {base253} from '../fittings253.js'
import {draw253} from '../fittings253.js'
import {yards257,decode255,valid255} from '../fittings253.js'
const kit=[['ram78','fast78','grab78','beam78','kff'],['rush78','grab78','beam78','kff'],['rush78','grab78','beam78','kff'],...Array(6).fill([]),['grab78','beam78','boost78','flak78'],['krush78','boost78','flak78'],['boost78','flak78'],['boost78','flak78'],['boost78','flak78'],['flak78'],['rush78','grab78','beam78','kffBig'],...Array(4).fill(['grab78','beam78','kffBig'])]
function check(cls,up,tk,yard,skin){
 const i=yards257.indexOf(cls),unit={up,tk,yard,name:cls,ships:[[cls,cls]]},F={list:i<0?'merchantfleet':yard?'expedition':'greentide',units:[unit]}
 a.musterUnit(F,0,unit);const s=g.ships.at(-1);a.placeUnit(s.unit,{spots:[{s,x:0,z:2}],yaw:0})
 const fit255=s.fit255
 if(skin){assert.equal(s.skin79,skin);assert.equal(s.thing[skin],true);if(cls==='explorer4'){assert(s.weapons.some(w=>w.torp===8));assert(s.weapons.some(w=>w.bays===4))}else assert(!s.weapons.some(w=>w.lance))}
 else{assert(valid255(cls,fit255));assert.deepEqual(s.thing.yardFit255,{kind:i,fit:fit255});if(yard)assert.deepEqual(decode255(fit255),yard);else for(const q of up)assert(s.ups.includes(q))}
 const r={meta:[{cls:skin||cls,fit255:fit255||undefined,maxHp:s.maxHp,team:0,name:cls,size:s.thing.size}],snaps:[0,1].map(turn=>({turn,who:'TURN',log:[],ships:new Float32Array([turn,0,0,s.hp,9]),blasts:[]}))};capture(r,{result:'Victory'},'Fleet Battle',F.list);const m=project(JSON.parse(JSON.stringify(r.film)),{},a.CLASSES).meta[0];assert.deepEqual(draw253(m.cls,null,m.fit255),skin?{[skin]:true}:{yardFit255:s.thing.yardFit255});n++;return fit255
}
for(const [i,keys] of kit.entries())if(keys.length){const seen=new Set();for(let mask=1;mask<2**keys.length;mask++){
 const value=check(yards257[i],keys.filter((_,j)=>mask&(1<<j)),i===1?'double':i<3?'tube':null);assert(!seen.has(value));seen.add(value);assert.equal(value&7,i===1?3:i<3?1:0)
}}
console.log(n,'Ork kit combinations');for(const x of [5,32,512,0,-1,1.5,2**32])assert(!valid255('basha',x))
for(const [j,c] of yards257.slice(3,9).entries())for(let t=0;t<3;t++)check(c,[],null,[t,1,1,j===1||j===2||j===5?1:0,3,3,j===0?0:8,j<3?0:10]);
check('hero4',['heroRails'],null,null,'heroRails257');check('hero4',['heroRails','mineSwap'],null,null,'heroRailsMine257');check('explorer4',['borKan'],null,null,'borKan257');console.log(n,'total deployments & film projections')
