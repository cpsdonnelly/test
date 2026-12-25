/* Every class in the game must draw a model that has a file: the bench never loads models, so only this catches a missing one. */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {loadGame} from './loadgame.mjs'
import {draw253,yard253} from '../fittings253.js'
globalThis.bfgBench={}
const {CLASSES}=await loadGame(['CLASSES']),shared=new Set(['colonyHull','tauToken','yardFit255','broodFit253'])
const skin=c=>{const s={cls:c,ups:[],weapons:[],...CLASSES[c]};return s.skin79||yard253(s)||c}
const known=k=>shared.has(k)||fs.existsSync(new URL('../'+k+'.js',import.meta.url))
const missing=Object.keys(CLASSES).filter(c=>Object.keys(draw253(skin(c))).some(k=>!known(k)))
assert.deepEqual(missing,[],'ship classes without a model')
console.log('ship models hold · '+Object.keys(CLASSES).length+' classes');process.exit(0)
