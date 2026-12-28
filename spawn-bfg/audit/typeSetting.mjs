/* The TYPE MOVE setting steps button, button and tap, off; a new visit reads the same choice back. */
import assert from 'node:assert/strict'
import fs from 'node:fs'
const src=fs.readFileSync(new URL('../controls181.js',import.meta.url),'utf8'),at=src.indexOf('export let typeCourse'),end=src.indexOf('\n',src.indexOf('function toggleCourse'))
const code=src.slice(at,end).replace(/export /g,'')
const visit=async kept=>{const box={v:kept},storage={read:async()=>box.v,write:async(k,v)=>{box.v=v}}
 const t=new Function('storage','let writes=Promise.resolve();'+code+';return {toggleCourse,loadCourse,at:()=>typeCourse+"/"+typeButton}')(storage)
 t.loadCourse();await new Promise(r=>setTimeout(r,5));return {...t,box}}
const a=await visit();assert.equal(a.at(),'false/true','the button shows from the start')
const seen=[];for(let i=0;i<3;i++){a.toggleCourse();await new Promise(r=>setTimeout(r,2));seen.push(a.at());assert.equal((await visit(a.box.v)).at(),a.at(),'kept')}
assert.deepEqual(seen,['true/true','false/false','false/true'])
assert.equal((await visit([0])).at(),'false/true');assert.equal((await visit([1])).at(),'true/true')
console.log('TYPE MOVE: button, button and tap, or off, and the choice is kept')
