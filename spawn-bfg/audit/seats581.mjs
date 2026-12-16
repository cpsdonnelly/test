import {mode582,axis582} from './modes582.mjs'
// Epoch 27 Sharp576: OPP=mix, MATCHES=random:100, five seeds per draw.
// Derive both seat labels from the run protocol, independent of the saved minds.
import assert from 'node:assert/strict'
import {createReadStream,readdirSync} from 'node:fs'
import {createGunzip} from 'node:zlib'
import {createInterface} from 'node:readline'
import {MINDS,encode,SCENARIOS} from '../learned/features.mjs'
const counts=[0,0,0,0];const src=process.argv[2], keys=new Set, sides=[0,0], kinds=[0,0],scens=new Set,steps=new Set
let games=0,usable=0,checks=0,control=0,excluded=0
for (const name of readdirSync(src).filter(n=>n.endsWith('.ndjson.gz')).sort()) {
 const lines=createInterface({input:createReadStream(src+'/'+name).pipe(createGunzip()),crlfDelay:Infinity})
 for await(const line of lines){if(!line.trim())continue
  const r=JSON.parse(line);assert.equal(r.rules,28);assert.equal(r.bench,575)
  if(r.key.startsWith('control922/')){control++;continue}
  const m=/^tune(\d+)\/(\d+)\/([^/]+)\/([0-4])$/.exec(r.key);assert(m,r.key);const [_,step,draw,match,j]=m
  assert(+step>=528&&+draw<100);assert.deepEqual(match.split(','),r.draw);assert([0,1].includes(r.side))
  const mode=mode582(r);counts[mode]++;const alt=(5*Number(draw)+Number(j))%2,expected=['sharp','sharp'];expected[1-r.side]=alt?'sharp':'heur'
  assert.deepEqual(r.minds,expected,r.key);assert(SCENARIOS.includes(r.scen));steps.add(step);scens.add(r.scen)
  assert(/^[0-9a-f]{10}$/.test(r.weights));games++;sides[r.side]++;kinds[alt]++
  if(!r.snaps.length){excluded++;continue}
  const id=r.key+'/'+r.side+'/'+r.weights;assert(!keys.has(id),'duplicate recorded policy '+id);keys.add(id);usable++
  for(const [k,s] of r.snaps.entries()){
    const seat=1-s.after;assert([0,1].includes(seat));if(k)assert.notEqual(s.after,r.snaps[k-1].after)
    const {glob}=encode(r,k),bits=[];for(const i of [seat,1-seat])bits.push(...MINDS.map(t=>Number(t===expected[i])),0)
    axis582(glob,mode);assert.deepEqual(glob.slice(7,7+bits.length),bits);checks++
  }
 }
}
assert(usable&&sides.every(Boolean)&&kinds.every(Boolean));if(process.env.FULL565)assert(counts.every(Boolean));console.log({counts,games,usable,excluded,control,checks,sides,kinds,steps:steps.size,scenarios:scens.size})
