// Real module, staged campaign decisions, no account/device writes.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg257-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {crew257,eligible34,records,refits49,CLASSES,newGame,G,stash33,resume33,resolve33,LISTS,appeals25,side91}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G
const carrier={weapons:[{bays:2}],ups:[]}
let cases=0
for(const faction of ['imperial','chaos','mechanicus','rogue','inquisition','marines','darkeldar','eldar','orks','tau'])for(const escort of [false,true]){
 const xen=['darkeldar','eldar','orks','tau'].includes(faction),row=xen?['gunn','host','analyst','ace','disc','elite']:['gunn','eng','trim','pilots','disc','elite']
 for(let i=0;i<6;i++){
 const s={...carrier,faction,escort,unit:{ships:[carrier]}};assert.equal(a.crew257(s,()=>i+1),row[i]);s.ups=[row[i]];const dice=[i+1,(i+1)%6+1];assert.equal(a.crew257(s,()=>dice.shift()),row[(i+1)%6]);s.ups=row;assert.equal(a.crew257(s),null);cases++
 }
}
for(const faction of ['necrons','tyranids'])assert.equal(a.crew257({...carrier,faction}),null)
for(const s of [{ups:['mineSwap']},{hawk34:true},{weapons:[{bays:2,cutters:true}]},{ups:['karrier72']},{impaler5:1},{weapons:[]}]){const dice=[4,6];assert.equal(a.crew257({...carrier,faction:'imperial',...s},()=>dice.shift()),'elite')}
console.log('crew rolls, duplicates, exhausted',cases)
for(const [cls,ups,weapons,yes] of [['dauntless',['dauntFish'],[{torp:6}],true],['victory',['vicTorp250'],[{torp:9}],true],['lunar',['novaSwap'],[{nova:true}],false],['dictator',['mineSwap'],[{torp:6}],true],['mars',[],[{bays:4}],false]]){
 g.service='gothic';const r={earned:[]},s={register:'test',cls,ups,weapons,name:cls};a.records.gothic={hulls:{test:r}};g.appeals={options:[{s,r}],index:0};a.stash33();a.resume33('gothic');assert.equal(!!a.eligible34(g.appeals,8).length,yes);assert.equal(!!a.eligible34(g.appeals,7).length,cls==='mars')
}
for(const [k,key] of [['moreAA','turret'],['aimKit','matrix']])assert(!a.refits49({cls:'mars',ups:[k]},{earned:[]}).flat().includes(key))
g.service='greentide';assert(a.refits49({cls:'lunar',ups:[]},{earned:[]}).flat().includes('jink'))
console.log('5 fitted awards after stash/resume; 2 named refit exclusions; Ork list')
const roles={};for(const list of Object.keys(a.LISTS)){g.service=list;const p=a.appeals25({renown:51},[{}]);(roles[p.plans.some(x=>x[2])?'other':'standard']??=[]).push(list)}console.log(roles)
