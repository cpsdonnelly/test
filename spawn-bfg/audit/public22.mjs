// The release list is edited by hand. JavaScript keeps the last of two rows with one name, so a leftover row can quietly undo a release.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {fan678} from '../fan678.js'
import {releasedKeys,releasedSheet,readings} from '../publicSheets.js'
const text=readFileSync('publicSheets.js','utf8'),from=text.indexOf('const decisions={')
const rows=[...text.slice(from,text.indexOf('\n}',from)).matchAll(/^ (fan\d+):"([^"]*)",$/gm)].map(m=>[m[1],m[2]]),names=rows.map(r=>r[0])
assert.deepEqual(names.filter((k,i)=>names.indexOf(k)!==i),[],'missions listed twice')
assert.deepEqual(names.slice().sort(),Object.keys(fan678).sort(),'every mission has one row')
const released=rows.filter(r=>['solo','both'].includes(r[1])).map(r=>r[0]);assert.deepEqual(releasedKeys,released)
for(const k of released){assert(releasedSheet(k,fan678[k].fan),k+' is marked finished but the game hides it');assert(readings[k],k+' has no notes for the player')}
const n={};for(const [,s] of rows)n[s]=(n[s]||0)+1
console.log(released.length+' missions released',n)
