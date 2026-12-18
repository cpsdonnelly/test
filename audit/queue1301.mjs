import fs from 'node:fs'
import assert from 'node:assert/strict'
const s=fs.readFileSync('online.js','utf8')
const exercise=Function(`return async function(){let loaded109=true,writing109=false,shelf109={duels:[],fleets:[]},storage={write(){return new Promise(resolve=>release=resolve)}},release,key109='',clone109=structuredClone,notice109,custom109,at109,edit={id:30,B:{list:'gothic',units:[]}}
${s.slice(s.indexOf('let draft1293=null'),s.indexOf('function follow1293'))}
const h={g:{}};draft1293={holder:edit,kind:'duels',key:'x',base:'Port Maw',sig:identity1293(edit.B)};track1293(h);if(writing109)throw Error('untouched starter saved');for(let n of [1,2,3]){edit.B.change1285=n;track1293(h)}edit=null;track1293(h);release();await new Promise(resolve=>setImmediate(resolve));release();await new Promise(resolve=>setImmediate(resolve));return shelf109.duels}`)()
const rows=await exercise();assert.equal(rows.length,1);assert.equal(rows[0].B.change1285,3);console.log('delayed save: last of three swaps kept after exit')
