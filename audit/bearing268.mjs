import fs from 'node:fs'
const src=fs.readFileSync('audit/arcs195.mjs','utf8');await import('data:text/javascript;base64,'+Buffer.from(src+`
let k268=0;for(let turn=0;turn<360;turn+=15){s.yaw=turn*Math.PI/180;for(let b=0.5;b<360;b++)for(let d of [1,2.9999,3.0001]){const a0=b*Math.PI/180-s.yaw;t.x=d*Math.sin(a0);t.z=-d*Math.cos(a0);const expected=d<3&&(b<135||b>225);assert.equal(a.bears(s,s.weapons[0],t),expected,[turn,b,d]);k268++}}console.log(k268,'Infidel bearings')`).toString('base64'))
