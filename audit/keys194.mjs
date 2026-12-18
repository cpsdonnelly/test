import assert from 'node:assert/strict'
import {starts} from '../keys.js'
const raw=Object.fromEntries(Object.keys(starts).map(k=>[k,{code:k}]))
let bytes;globalThis.storage={read:async()=>bytes,write:async(k,s)=>{bytes=new TextEncoder().encode(s)}};globalThis.canvas={height:700,width:390}
async function session(i){const c=await import('../controls181.js?session='+i);c.apply181(raw);await new Promise(r=>setTimeout(r,1));return c}
function press(c,id){let hit=false;c.settings181((k,t)=>{if(k===id)hit=true;return k===id},{play(){}});assert(hit,id)}
const a=await session(1);press(a,'layoutaction0');press(a,'layoutslot0');await new Promise(r=>setTimeout(r,1));assert(bytes);const b=await session(2);assert.equal(b.binding('deck'),'J');assert.equal(b.apply181(raw).deck.code,'extra1');press(b,'layoutreset');await new Promise(r=>setTimeout(r,1));const c=await session(3);assert.equal(c.binding('deck'),'K');assert.equal(c.apply181(raw).deck.code,'deck');console.log('fresh modules, simulated device storage: J then K')
