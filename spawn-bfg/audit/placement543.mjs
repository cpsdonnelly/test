import {compile} from '../scenarios/parts531.mjs'
import assert from 'node:assert/strict'
const r={id:'fixture',title:'fixture',source:'test only',code:'00000',table:[120,80],order:{deploy:['d','a'],first:'a'},sides:{a:{points:20,anywhere:true,clearance:15},d:{points:10,facing:'top'}},map:['b 0 30 120 20 Patrol'],entries:[{side:'a',turn:2,edge:'ne',id:'escort',need:4}],objectives:[{kind:'destroy',side:'a',vp:10}]};const c=compile(r)
assert(c.place('d',10,40,'top'));assert(!c.place('d',10,40,'left'));assert(!c.place('d',10,20,'top'));for(let x=0;x<=120;x++)assert.equal(c.place('a',x,20,null,[{x:20,y:20}]),Math.abs(x-20)>=15)
for(let t=1;t<5;t++)for(let n=1;n<=6;n++){assert.equal(c.arrivals('a',t,n).length,+(t>=2&&n>=4));assert(!c.arrivals('a',t,n,['escort']).length)}
assert.equal(c.result({a:1,d:1}),null);for(let tie of ['a','d','draw'])assert.equal(compile({...r,tie}).result({a:1,d:1}),tie);assert.throws(()=>compile({...r,order:{deploy:['a','a']}}));console.log('placement, arrival and outcome fixtures passed')
