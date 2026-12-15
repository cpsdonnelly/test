import fs from 'node:fs'
import assert from 'node:assert/strict'
import {squad79,officer79} from '../victory.js'
const s=fs.readFileSync('online.js','utf8'),score=Function('officer79','squad79',s.slice(s.indexOf('function scoreDuel1003'),s.indexOf('\n}',s.indexOf('function scoreDuel1003'))+2)+';return scoreDuel1003')(officer79,squad79)
let n=0,m=0
for(const team of [0,1])for(let size=2;size<=6;size++)for(let states=0;states<3**size;states++){
 let v=states,dead=0,gone=0,pts=0;const group=[];for(let j=0;j<size;j++){const a=v%3;v=Math.floor(v/3);dead+=a===0;gone+=a===1;const points=[35,30,40,25,45,35][j];pts+=points;group.push({escort:true,team,hp:+(a===2),fled:+(a===1),points})}
 const expected=dead===size?pts:dead*2>=size?Math.floor(pts*.25):gone+dead===size?Math.floor(pts*.1):0;const B={units:[[group]]};for(let i=0;i<2;i++){score(B);assert.equal(B.score[team],0);assert.equal(B.score[1-team],expected)}n++}
for(const team of [0,1])for(const officerCost79 of [50,75])for(const bridge of [false,true])for(let hull=0;hull<=8;hull++)for(const exit of [false,true]){if(!hull&&exit)continue;const points=180+officerCost79,s={team,bridge,points,officerCost79,max:8,hp:exit?0:hull,fled:exit?hull:0,flagRolls:2};const B={units:[[[s]]]};const base=bridge?180:points;let expected=!hull?points:(bridge?officerCost79:0)+(hull<=4?Math.floor(base/4):exit?Math.floor(base/10):0);score(B);assert.equal(B.score[1-team],expected);assert.equal(s.flagRolls,bridge||!hull?0:2);m++}console.log(n,'escort distributions',m,'commander outcomes')
import {fractionVP} from '../victory.js'
const salvage=Function('fractionVP',s.slice(s.indexOf('function salvage75'),s.indexOf('function nova122'))+';return salvage75')(fractionVP)
let z=0;for(const presence of [0,1,2,3])for(const team of [0,1])for(const officerCost79 of [0,50,75])for(const hulk of [false,true])for(const fled of [0,3]){
 const ships=[0,1].map(team=>({team,hp:presence&(1<<team)?1:0}));ships.push({hp:0,team,officerCost79,points:175+officerCost79,hulk,fled});const b={ships,score:[3,7]};const expect=hulk&&!fled?87:0;salvage(b);assert.deepEqual(b.score,[3+(presence===1?expect:0),7+(presence===2?expect:0)]);z++}console.log(z,'salvage distribution checks, excludes commander as implemented')
