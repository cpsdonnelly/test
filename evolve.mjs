// Bench pilot: two independent 200-game generations. Only fleet battle VP labels are calibrated here.
import fs from 'node:fs'
let seed=3812;const noise=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/2147483648-1);
const [ledger,model,output]=process.argv.slice(2);let m={generation:0,value:Array(10).fill(0),population:Array.from({length:10},()=>Array.from({length:10},(_,i)=>i<6?noise()*.6:0))};
if(ledger!=='init'){
 m=JSON.parse(fs.readFileSync(model));seed+=m.generation;const r=fs.readFileSync(ledger,'utf8').trim().split('\n').map(JSON.parse);if(r.length!==200||new Set(r.map(v=>v.id+'/'+v.learning.genome)).size!==200)throw Error('need 200 unique completed games');if(r.some(b=>b.learning.objective)){
 const pairs=new Map();for(const b of r){if(!b.learning.objective||b.learning.generation!==m.generation||![0,1,null].includes(b.winner))throw Error('incompatible objective');const key=b.id.slice(0,-2)+'/'+b.learning.genome;const prev=pairs.get(key);if(prev&&(prev.learning.genome!==b.learning.genome||prev.learning.labSide===b.learning.labSide||JSON.stringify(prev.lists)!==JSON.stringify(b.lists)))throw Error('not paired');pairs.set(key,b)}if(pairs.size!==100)throw Error('missing swaps');
 }
 if(r[0].id.startsWith('cycleB'))for(let i=20;i<200;i++)if(r[i].id!==r[i%20].id||JSON.stringify(r[i].lists)!==JSON.stringify(r[i%20].lists))throw Error('unmatched');
 const scores=m.population.map(()=>0),n=scores.slice();let states=0;
 for(const b of r){const {genome:k,labSide:t,traces}=b.learning;const y=b.learning.objective?(b.winner===null?0:b.winner===t?1:-1):Math.tanh((b.result.vpImp-b.result.vpChaos)*(t?-1:1)/b.j.caps[0]);scores[k]+=y;n[k]++;for(const row of traces){const error=y-Math.tanh(row.reduce((a,v,i)=>a+m.value[i]*v,0));row.forEach((v,i)=>m.value[i]+=.015*v*error);states++}}
 if(n.some(x=>x!==20))throw Error('unbalanced exposure');const rank=scores.map((v,i)=>i).sort((i,j)=>scores[j]-scores[i]);const old=m.population;m.population=rank.map((k,j)=>j<2?old[k]:old[rank[j%3]].map((v,i)=>v+.18*noise()));m.generation++;m.states=(m.states||0)+states;m.games=(m.games||0)+200;console.log(m.games,m.states,m.value)
}
fs.writeFileSync(output,JSON.stringify(m))
