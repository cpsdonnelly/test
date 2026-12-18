import {enter71} from '../contacts.js'
import assert from 'node:assert/strict'
let n=0
for(const team of [0,1])for(const speed of [15,20,25,30])for(const faction of ['tyranids','chaos'])for(const support of [false,true]){
const p={x:0,z:0},g={ships:support?[{team,x:0,z:0,hp:4}]:[],turn:3,roll71:[],contacts71:[]};g.contacts71[team]=[{p,edge:0,group:[{ships:[{speed,faction}]}]}];let seen=false;try{await enter71(g,team,{isAI:()=>false,ask:async q=>{assert.equal(q.body.includes('Tyranid'),faction==='tyranids');return true},arrival426:async(u,need)=>{assert.equal(need,(speed<=20?5:speed<30?4:3)-Number(faction==='tyranids')-2*Number(support));seen=true;throw 'checked'}})}catch(e){if(e!=='checked')throw e}assert(seen);n++}console.log(n,'contact thresholds')
