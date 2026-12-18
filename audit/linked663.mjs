import {campaign659,records626,order651} from '../scenarios/records626.mjs'
import {flow661} from '../scenarios/flow661.mjs'
import assert from 'node:assert/strict'
const deck=records626();let total=0
for(const [name,seq] of Object.entries(order651)){
 const c=campaign659(deck,name)
 for(const sheet of seq){assert.equal(c.next().sheet,sheet);c.finish(sheet,name==='corribra'?'chaos':'draw',{a:{},d:{}});total++}
 assert.equal(c.next(),null)
}
console.log(total,'campaign transitions')
const f=flow661();for(const id of [4,34,12,19]){const game=await f.play(id,{first:0,setup:{limit:1000,direction:1},lists:['gothic','incursion'],confirmLayout:true,facts:{extraA:{platform:0},extraD:{platform:0}}});console.log(id,game.turns,game.winner)}
