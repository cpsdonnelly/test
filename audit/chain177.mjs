import fs from 'node:fs'
import assert from 'node:assert/strict'
const src=fs.readFileSync('online.js','utf8'), check=Function(src.slice(src.indexOf('const empty=u=>'),src.indexOf('function moveDuel('))+';return reload')()
let n=0
for(const bridge of [false,true])for(const budget of [0,1,2])for(const lead of [0,16,32,40,48])for(const x of [2,8,9,12])for(const y of [2,8,9,12])for(const z of [2,8,9,12]){
 const run=()=>{
 const group=(cmd,extra={})=>[{hp:1,ld:8,weapons:[{torp:2,loaded:false}],cmd,...extra}]
 const groups=[group(lead|64,{flagRolls:budget,bridge}),group(8),group(32|64),group(16),group(0)]
 const dice=[x,y,z,12,12,12,12,12].flatMap(a=>[Math.floor(a/2),Math.ceil(a/2)])
 const result=check({dice:()=>dice.shift()},groups,s=>s.cmd)
 const firstFail=lead!==32&&x>8&&(bridge||!budget||y>8)
 assert.equal(groups[1].reload,'Skip');assert.match(groups[2].reload,/^Brace/)
 assert.equal(groups[3].reload==='Blocked',firstFail)
 assert.equal(groups[4].reload==='Blocked',firstFail||groups[3].reload.endsWith('fail'))
 assert.equal(groups[4][0].weapons[0].loaded,groups[4].reload.endsWith('pass'))
 assert.equal(groups[0][0].flagRolls,budget-groups.filter(g=>g.reload.includes('→')).length)
 if(bridge)assert.equal(groups[0][0].flagRolls,budget)
 return [result,groups.map(g=>g.reload),groups[0][0].flagRolls]}
 const other=()=>check({dice:()=>6},[[{hp:1,ld:6,weapons:[]}]],()=>16)
 const a=run();other();other();assert.deepEqual(run(),a);n++
}
console.log(n,'five-group cases with unrelated failed opponent order before vs after')
