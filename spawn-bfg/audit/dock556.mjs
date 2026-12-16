// XR14:588, boundary checks. Escaped and outer targets give no destruction credit.
import {dock} from '../docks.js'
import assert from 'node:assert/strict'
let n=0
for(const atk of [0,1])for(let mask=0;mask<128;mask++)for(const lost of [0,187,188,330,750])for(const escaped of [true,false]){
 const ships=['station','station','dock','inner','inner','inner','inner','outer'].map((dockRole,i)=>({dockRole,dead:i===7||!!(mask&1<<i)}));ships.push({dockCost:lost,dead:true},{dockCost:750-lost,disengaged:escaped});const v=dock.report({atk,ships});assert.equal(v.need,188);assert.equal(v.won,mask===127&&lost>=188);assert.equal(v.lost,lost);assert.equal(v.escaped,escaped?750-lost:0);n++
}console.log(n,'docks outcomes')
