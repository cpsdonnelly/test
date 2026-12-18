// The high-orbit divisions and contact arrows belong to different diagrams, not the same picture.
import fs from 'node:fs';import assert from 'node:assert/strict'
import {svg} from '../atlas/draw.mjs'
const r=JSON.parse(fs.readFileSync('scenarios/data/60106-tv-bbgm-planetary-assault.json'));const contact=['r 0 0 180 60 Low_orbit','a 0 105 180 15 Transport'];for(const [n,x] of [[5,0],[1,30],[2,60],[3,120],[4,150],[6,180]])contact.push(`o ${x} 82 ${n}`)
const spec={frame:r.table,sheet:192,drawing:contact,contact577:true};const s=svg(spec,'192   ·   CONTACT OPTIONS  /  DEPTH ILLUSTRATIVE',[15,30,60]);assert(s.includes('CONTACT OPTIONS'));fs.writeFileSync('atlas/contacts577.svg',s)
