import assert from 'node:assert/strict'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const raw=fs.readFileSync('game.js','utf8')
const src=raw.replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/limits-');let a
try{
 fs.writeFileSync(dir+'/game.mjs',src+`\nexport {allies135,lose79,fallen79,wingError255,reserve255,rerollOK,shipPts,defaultBuild,chanceBuild,newGame,G,LISTS,buildWhy,buildPts,raiders242,wings240,encounter235,chanceList235,kindOf,cmdOf,commandMenu,fleetOf}`)
 a=await import(dir+'/game.mjs')
}finally{fs.rmSync(dir,{recursive:true})}
a.newGame()
const g=a.G,lists=Object.keys(a.LISTS),fac=l=>a.LISTS[l].fac||(a.LISTS[l].side?'chaos':'imperial')
assert.equal(lists.length,23)
g.scen='chance'
import {warning256,hand256} from '../eligibility249.js'
for(g.atk of [0,1]){
 g.scen='chance'
 const team=1-g.atk
 for(const t of [team,g.atk]){
  const b=a.chanceList235(t,'expedition');assert.equal(a.buildWhy(b),'');b.units.find(u=>u.ships[0]==='dauntless').ships=['rtbrig'];if(t===team)assert.equal(a.buildWhy(b),'5 points over 1000');else assert.match(a.buildWhy(b),/Man O/)
 }
 g.scen='hidden'
 for(const list of ['banisher','banishergk']){
  const p=a.raiders242(list,g.atk);assert(!warning256(list,p));assert(hand256(list,p,[6,6,6,6,4]).some(e=>e?.officer357));assert(hand256(list,p,[6,6,6,4,5]))
 }
 g.scen='alien135';g.ships=[];g.units=[];g.cmd=[null,null];g.turn=6;g.auto=true;g.roll135=0;g.terrain=[]
 const wing={team,list:'incursion',cmd:true,adm:{u:0,s:0},units:[{ships:['murder']}]},parent={team,list:'gothic'}
 assert.equal(a.wingError255(wing,parent),'');assert(a.wingError255({...wing,adm:{u:0,s:1}},parent));
 const main=g.cmd[team]={rerolls:2,ship:{team,crit:{}}};const [u]=a.reserve255(wing,team),[s]=u.ships;assert(!a.rerollOK(team,s));await a.allies135();assert(!s.off)
 assert.equal(g.cmd[team],main);assert.equal(a.shipPts(s),220);assert(a.rerollOK(team,s));assert.equal(s.wingCmd255.rerolls,1)
 a.lose79({...s});assert(a.rerollOK(team,s));a.lose79(s);assert.equal(a.fallen79(s),50);assert.equal(s.wingCmd255.rerolls,0);assert(!a.rerollOK(team,s));assert.equal(main.rerolls,2);assert(a.rerollOK(team,main.ship));console.log('Passed, attacker',g.atk)
}
