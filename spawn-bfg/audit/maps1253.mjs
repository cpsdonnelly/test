import assert from 'node:assert/strict'
import fs from 'node:fs'
const src=fs.readFileSync('online.js','utf8'),{encode1253,read1253,agreed109}=Function(src.slice(src.indexOf('function agreed109('),src.indexOf('function preview1253('))+';return {encode1253,read1253,agreed109}')()
const list=['rocks','moon','cloud','rift','small','medium','large'].map((kind,i)=>({x:i-3,z:.25*i,...(i>3?{kind:'planet',size:kind}:{kind})}))
const codes=encode1253(list),a={online:{map109:16777216,chart1253:codes}},b={online:{map109:0,chart1253:Array(96).fill(0)}}
assert.deepEqual(encode1253(read1253(a.online)),codes)
for(const i of [0,1,2])for(const j of [0,1,2]){a.online.vote109=i;b.online.vote109=j;for(const pair of [[a,b],[b,a]])assert.equal(agreed109(...pair),i===1&&j===1?16777216:0)}
const backup={chart1253:Array(96).fill(0),orders:[],fit:[]},save=Function('seat','logbook','B','let pending1407=null;'+src.slice(src.indexOf('function record(B)'),src.indexOf('function exit(h,lost'))+';record(B)');Object.assign(a.online,{fit:[],count:0,salt:23});save(a,()=>backup,{side:0,books:[a,b]});assert.deepEqual(backup.chart1253,codes);console.log('7 feature types, both votes in either order, order backup')
for(const scale1254 of [1,1.5,2,2.5])for(let angle1254=0;angle1254<6;angle1254++)for(const kind of ['rocks','cloud','rift']){const chart1253=encode1253([{kind,x:1,z:-1,scale1254,angle1254}]);const [p]=read1253({chart1253});assert.equal(p.kind,kind);assert.equal(p.scale1254,scale1254);assert.equal(p.angle1254,angle1254)}console.log('72 shape round trips')
for(const kind of ['planet','moon'])for(let d=1;d<=50;d++){const chart1253=new Uint32Array(encode1253([{x:0,z:0,kind,r:d/20,size:d<16?'small':d<26?'medium':'large'}]));const [p]=read1253({chart1253});assert.equal(p.kind,kind);assert.equal(p.r,d/20)}
