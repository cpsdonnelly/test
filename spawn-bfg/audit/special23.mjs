import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {profiles,topics,extracts} from '../specialText23.js'
import {rules23} from '../specialRules23.js'
const {LISTS,CLASSES}=await loadGame(['LISTS','CLASSES'])
const fleet=new Set(Object.values(LISTS).flatMap(q=>q.ships))
for(const k of fleet)assert(profiles[k],k)
for(const parts of [...Object.values(profiles).map(p=>p[2]),...Object.values(topics)])for(const id of parts)assert(extracts[id],id)
const read=(cls,ups=[],tk='')=>rules23({...CLASSES[cls],cls,ups},tk,true)
const text=[...fleet].map(k=>read(k));assert(text.every(v=>!/undefined|\[object Object\]/.test(v)))
console.log('Roster classes',fleet.size,'with excerpts',text.filter(Boolean).length,'no notes',[...fleet].filter(k=>!read(k)))
for(const k of ['emperor','astra354','oberon','memperor472','moberon472'])assert.match(read(k),/Sensors \+1 Ld at all times \(max 10\)/)
assert.doesNotMatch(read('va480'),/Sensors/);assert.match(read('va480'),/125%/)
assert.match(read('apocalypse'),/beyond 30cm/);assert.match(read('dirge'),/base speed to 25cm/)
assert.match(read('shroud'),/Negative Energy Veil:/);assert.doesNotMatch(read('shroud',['warShell']),/Negative Energy Veil:|Nebuloscope Pylons:/)
assert.match(read('scythe',['veilHull']),/cannot be detected by mines/)
const d3=read('retribution',[],'rare');for(const t of ['Seeking torpedoes:','Melta torpedoes:','Vortex torpedoes:','Usable only once per game.'])assert(d3.includes(t),t)
console.log('Ship rules checks passed')
