import fs from 'node:fs'
import assert from 'node:assert/strict'
const src=fs.readFileSync('online.js','utf8'),start=src.indexOf('let drawn=new Set()'),end=src.indexOf('\n}',start)+2
const hide='none',ui={};let reads=0
for(let j=0;j<500;j++){let v=hide;ui[j]={get style(){reads++;return v},set style(x){v=x}}}
const render=new Function('ui','hide',src.slice(start,end)+';return ids=>{drawn.clear();for(const k of ids){ui[k].style="shown";drawn.add(k)}retire1336()}')(ui,hide)
let cost=0
for(let i=0;i<300;i++){const ids=Array.from({length:i%5===0?0:12},(_,j)=>(j+7*i)%500);reads=0;render(ids);cost+=reads;for(let j=0;j<500;j++)assert.equal(ui[j].style,ids.includes(j)?'shown':hide)}console.log('300 synthetic transitions; retirement reads',cost);assert(cost<=3600)
