import fs from 'node:fs'
import assert from 'node:assert/strict'
import {officer79,squad79} from '../victory.js'
const src=fs.readFileSync('online.js','utf8'), section=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
const {critical63,reload,scoreDuel1003}=Function('officer79','squad79',section('const empty=u=>','function moveDuel(')+section('function critical63','// XR Appendix 5')+section('function scoreDuel1003','let air276=')+';return {critical63,reload,scoreDuel1003}')(officer79,squad79)
let n=0
for(const team of [0,1])for(const hit of [false,true])for(const ld of [6,8,9,10])for(const cost of [50,75])for(const rolls of [1,2])for(const hp of [4,8])for(const first of [true,false]){
 const ship={hp,max:8,ld,team,points:180+cost,officerCost79:cost,flagRolls:rolls,weapons:[]},other={hp:8,max:8,ld:8,points:180,team,weapons:[]}
 const fleet=first?[[ship],[other]]:[[other],[ship]],B={units:[fleet]}
 if(hit)critical63(ship,9,()=>1)
 assert.equal(ship.ld,ld-(hit?3:0));assert.equal(ship.flagRolls,hit?0:rolls)
 const dice=[6,6,1,1];B.dice=()=>dice.shift();reload(B,fleet,s=>s===other?80:0)
 assert.equal(other.lock54,!hit);assert.equal(ship.flagRolls,hit?0:rolls-1);assert.equal(dice.length,hit?2:0)
 for(let i=0;i<2;i++){scoreDuel1003(B);assert.equal(B.score[1-team],(hit?cost:0)+(hp===4?Math.floor((hit?180:180+cost)/4):0))}
 ship.hp=0;scoreDuel1003(B);assert.equal(B.score[1-team],180+cost);assert.equal(ship.flagRolls,0);n++
}
console.log(n,'command chains passed')
