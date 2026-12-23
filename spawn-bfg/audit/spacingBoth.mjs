import assert from 'node:assert/strict'
import {landing} from '../landingGrid.js'
import {scenarioRules} from '../scenarioHooks.js'
for(const [k,cm] of [['raid',20],['rear',10],['alien135',10]]){
assert.equal(scenarioRules({scen:k}).gap,cm)
for(const team of [0,1]){const s={team,band:[-6,-4,6,4,0]},q={team,x:0,z:0,landed:true},B={sheet:{k},ships:[s,q],terrain:[]}
assert.equal(!!landing(B,[s],[.321,0]),!team);assert(landing(B,[s],[.32+cm/15,0]))}}
console.log('three shared spacing rules, both seats')
