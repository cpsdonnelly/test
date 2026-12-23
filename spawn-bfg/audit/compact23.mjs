import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import {brief23} from '../shipReadout23.js'
const {CLASSES}=await loadGame(['CLASSES'])
const q=structuredClone(CLASSES.lunar);q.max=q.hp
const card=(s=q,weapons)=>brief23(s,s.shields,s.armorFront??s.armor,s.turrets,6,{weapons})
const base=card()
console.log(base)
for(const word of ['Arm 6+/5+','Ld 6','Port & Stbd · each side','WB FP6 · 30cm','Lances 2 · 30cm','Prow Torps S6 · 30cm · Ready'])assert(base.includes(word),word)
assert(!/None|2D6|undefined/.test(base));q.lock54=true;assert(card().includes('Ld 6 · Lock On'));q.lock54=false
for(const key of ['range','fp','fired']){let old=q.weapons[1][key];q.weapons[1][key]=key==='fired'?true:55;const v=card();assert(!v.includes('each side'));assert(v.includes('Port WB FP6 · 30cm')&&v.includes('Stbd WB'));q.weapons[1][key]=old}
q.starboard=1;assert(card().includes('Stbd WB FP6 · 30cm · DAMAGED'));q.starboard=0
const rows=['▸ Port batteries: FP6 · 30cm left','✕ Starboard batteries: FP6 · 30cm right · DAMAGED','▸ Port lances: lance 2 · 30cm left','▸ Starboard lances: lance 2 · 30cm right','◆ Concealed system · reveals on use']
const seen=card(q,rows);assert(!seen.includes('Torps'));assert(seen.includes('Concealed system'));assert(!seen.includes('each side'))
let n=0
for(const [k,c] of Object.entries(CLASSES)){
 const q={...c,max:c.hp,weapons:c.weapons||[],shields:c.shields||0,turrets:c.turrets||0}
 const txt=card(q)
 for(const w of q.weapons)if(w.range)assert(txt.includes(w.range+'cm'),k+' '+w.name+' '+txt)
 n++
}
console.log('checked '+n+' base profiles, distinct ranges, asymmetric damage, strength, firing state, Lock On, concealed system')
