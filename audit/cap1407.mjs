import fs from 'node:fs'
import assert from 'node:assert/strict'
const src=fs.readFileSync('online.js','utf8')
const run=new Function('assert',src.slice(src.indexOf('let pick1407'),src.indexOf('let format1270'))+`\nconst by1399=new Map(),o={salt:7,limit1407:100,orders:Array(100),air276:Array(750),more1313:Array(900),split1312:Array(300),sweep208:Array(70)};
assert.equal(limit1407(o),Infinity);assert(!same1407(o,{limit1407:99}));assert(same1407({limit1407:10},{}));
for(let r=0;r<105;r++){for(const [f,[n]] of Object.entries(stride1407))for(let i=0;i<n;i++)put1407(o,f,r*n+i,r*256+stride1407[f][1]+i);if(pending1407){o.extra1407=pending1407.data;pending1407=null}}
for(const [f,[n,k]] of Object.entries(stride1407))for(let i=0;i<n*105;i++)assert.equal(get1407(o,f,i),Math.floor(i/n)*256+k+i%n)`);run(assert);console.log('105 rounds, all five order fields, cap compatibility passed')
