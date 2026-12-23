import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
const a=await loadGame(['newGame','G','LISTS','CLASSES','costOf','reservePool']);a.newGame();a.G.scen='fleet'
// XR12 L142–152. Creator's division split, common allies.
const shared={strong499:350,bast499:255,cit499:185,dhow488:45,rig495:20,caravan497:200,kroot2530:145}
const pools={merchantfleet:{explorer4:230,hero4:180,trader62:105,defender62:50,messenger4:50,orca4:25},kororvesh:{custodian:330,protector:180,emissary:110,castellan:45,warden5:30}}
for(const [list,hulls] of Object.entries(pools))for(const team of [0,1]){
 const b={list,team,units:[]},expected={...hulls,...shared},rows=a.LISTS[list].ships
 assert.deepEqual(rows.slice().sort(),Object.keys(expected).sort());for(const c of rows)assert.equal(a.costOf(b,c),expected[c],c)
 assert(!a.reservePool(b).some(c=>Object.values(pools).some(p=>c in p)));console.log(list,team,rows.length,'entries matched')
}
const code=(await import('node:fs')).readFileSync('online.js','utf8')
const wire=Function(code.slice(code.indexOf('function formationCatalog('),code.indexOf('function prepareMuster('))+';return {rosterMessage,unpackMuster,clashChoice}')()
for(const [list,own] of Object.entries(pools)){
 const h={lists:a.LISTS,classes:a.CLASSES,clashRoster:()=>a.LISTS[list].ships,brood:()=>false,sharedCheck:()=>''}
 const legacy=[...Object.keys(own),...Object.keys(pools[list==='merchantfleet'?'kororvesh':'merchantfleet']),'dhow488','rig495','caravan497','kroot2530','strong499','bast499','cit499']
 for(const [id,c] of legacy.entries()){
 const f={list,units:[{ships:[c]}]},old={list:1,fit:[255],formation:[3,0,0,0,1,1,id,0]}
 const api=Function('options','sharedFits','cap1278','officerRoster',code.slice(code.indexOf('function formationCatalog('),code.indexOf('function prepareMuster('))+';return {unpackMuster,rosterMessage}')([[0,list]],[],()=>1000,x=>x)
 const allowed=(c in own||id>=11)&&!a.CLASSES[c].defence&&!a.CLASSES[c].transport
 const out=api.unpackMuster(h,old,0)
 assert.equal(out?.units[0].ships[0],allowed?c:undefined,c)
 if(allowed){assert.deepEqual(api.rosterMessage(h,f,1).choice.formation,old.formation);assert.equal(wire.clashChoice(h,f,1,1).choice.formation.at(-1),id)}
 }
}
console.log('36 legacy slots: exact hull or rejected; isolated codec, not match legality')
