import {mode582,axis582} from './modes582.mjs'
import {encode} from '../learned/features.mjs'
import {gunzipSync} from 'node:zlib'
import {readFileSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const dir=process.argv[2],sizes=[0,0,0,0],views=[0,0,0,0],matches=new Map
for(const f of readdirSync(dir))for(const line of gunzipSync(readFileSync(dir+'/'+f)).toString().trim().split('\n')){const r=JSON.parse(line),m=mode582(r);sizes[m]++;let pair=matches.get(r.key)||[];pair.push(r);matches.set(r.key,pair);for(const k of r.snaps.keys()){axis582(encode(r,k).glob,m);views[m]++}}
console.log({sizes,views});for(const pair of matches.values()){assert.equal(pair.length,2);assert.notEqual(pair[0].side,pair[1].side);for(const k of ['scen','ruleset','muster','result','vp','turns'])assert.deepEqual(pair[0][k],pair[1][k],pair[0].key+' '+k)}assert(views.every(Boolean))
