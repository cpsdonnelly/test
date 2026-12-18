import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame(['newGame','LISTS']);a.newGame();let count=0
for(const list of ['hivefleet','gestating','vanguard4'])for(let k=0;k<=6;k++)for(let d=0;d<=13;d++){
 if(!k&&!d)continue
 const ships=[...Array(k).fill('kraken'),...Array(d).fill('vdrone')],ok=k<=4&&2*k+d<=12&&(list!=='vanguard4'||2*k+d>=6)
 const msg=a.LISTS[list].rule({cls:{edrone:6,charybdis:1,scylla:1},cr:1,esc:6},1000,{units:[{ships}]});assert.equal(!msg,ok,[list,k,d,msg].join(' '));count++
}console.log(count,'squadron capacity cases, isolated fleet totals')
