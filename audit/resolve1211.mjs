import {loadGame} from './loadgame.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const a=await loadGame(['CLASSES','LISTS','POINTS','UPS']);const map={5:'victis353',32:'ark473',48:'falchion',88:'rtcutter:pth492',89:'rtcutter:fra492',90:'rtcutter:nek492',110:'dormant490',138:'scion484',139:'wage482',140:'est485',141:'slav486',142:'moon5 dying5 rose5 iron5',166:'biel4',167:'wild4',168:'flame4',169:'ulthwe4',170:'eldanesh4'}
let out=['# Old register · manually identified candidates','Source: old XR inventory. Prices and static lists only; not legal muster, exclusivity, or behaviour approval. Cutter upgrades are per squadron. Iron Thorn +20 confirmed in XR Xenos L123 for the six-bay fit; optional alternatives are separate. Dormant fortress uses defence selection, not Activated.','Source | Profile | Price | Static lists','---|---|---|---'];let n=0
for(const [id,name,cost,hits] of JSON.parse(readFileSync('audit/registry1209.json'))){if(hits.length)continue;n++
 for(const pair of map[+id].split(' ')){const [k,u]=pair.split(':');const h=a.CLASSES[k];assert(h);const lists=Object.keys(a.LISTS).filter(l=>a.LISTS[l].ships?.includes(k));if(u){assert(a.UPS[u].types.includes(k));assert.equal(a.UPS[u].pts,30)}const p=a.POINTS[k];assert.equal(p,+cost+(k==='iron5'?20:0));out.push(`${id} ${name} | ${pair} ${h.title} | ${p}${u?' +30 squadron':''} | ${lists.join(', ')||'check separate selection'}`)}}
assert.equal(n,17);writeFileSync('audit/resolve1211.md',out.join('\n')+'\n');console.log(n,'mapped')
