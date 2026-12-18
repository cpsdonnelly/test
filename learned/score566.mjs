// Score a frozen checkpoint. Train chooses on validation only, never these scores.
import {loadAll} from './data.mjs'
import {load,evaluate} from './model.mjs'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const [root,file]=process.argv.slice(2),D=loadAll(root),net=load(JSON.parse(readFileSync(file,'utf8'))),out={}
for(const k of ['val','test','holdout']){
 const S=D[k];if(k==='holdout'&&process.env.ALLOW_EMPTY_HOLDOUT==='1'&&S?.n===0){out[k]={n:0,status:'not evaluated'};continue}assert(S?.n>0);let correct=0,se=0,log=0;const games=new Map
 for(let i=0;i<S.n;i++){
  const p=evaluate(net,S.rows(i),S.globRow(i),S.scen[i],null,S.ctxRow(i)),best=Math.max(...p.logits),loss=best-p.logits[S.result[i]]+Math.log(Array.from(p.logits,x=>Math.exp(x-best)).reduce((a,b)=>a+b)),error=(p.margin-S.margin[i])**2,ok=+(p.logits.indexOf(best)===S.result[i]);assert(Number.isFinite(error+loss));correct+=ok;se+=error;log+=loss
  const g=games.get(S.game[i])||{correct:0,n:0};g.correct+=ok;g.n++;games.set(S.game[i],g)
 }
 out[k]={n:S.n,games:games.size,rmse:Math.sqrt(se/S.n),logloss:log/S.n,acc:correct/S.n,equalGameAcc:[...games.values()].reduce((x,y)=>x+y.correct/y.n,0)/games.size}
}
console.log(JSON.stringify(out,null,1))
