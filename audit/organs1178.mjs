import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','price46','musterUnit']);let cases=0
for(const [cls,k,price,kind] of [['kraken','krFeed464',-10,'feed'],['kraken','krClaw464',-5,'claw'],['kraken','krBio464',-5,'bio'],['kraken','krDuct464',-5,'duct'],['edrone','edFeed464',0,'feed'],['edrone','edBio464',0,'bio'],['edrone','edDuct464',0,'duct'],['vdrone','vdFeed464',0,'feed']])for(const team of [0,1])for(const n of [3,6]){
a.newGame();Object.assign(a.G,{scen:'fleet',auto:true});const ships=Array(n).fill(cls);assert.equal(a.price46({ships},k),n*price)
const spawn=up=>a.musterUnit({team,list:'hivefleet'},team,{name:'Brood',ships:ships.map((c,i)=>[c,'Drone '+i]),up}).ships
const stock=spawn([]),fit=spawn([k]);assert.equal(fit.length,n)
for(const [i,s] of fit.entries()){assert.equal(s.pts-stock[i].pts,price,k);assert.equal(stock[i].weapons[0].fp,cls==='kraken'?6:4);assert.equal(s.weapons.length,['feed','claw'].includes(kind)?0:1);if(kind==='feed')assert.equal(s.tendrils5,1);if(kind==='claw')assert.equal(s.claws5,2);if(kind==='bio')assert(s.weapons[0].bio&&s.weapons[0].range===15&&s.weapons[0].lance===2);if(kind==='duct')assert(s.weapons[0].loaded&&s.weapons[0].torp===2&&s.weapons[0].speed===20)}cases++}
console.log('PASS Tyranid escort fits',cases)
