import {records626,campaign659,order651} from './records626.mjs'
import {flow661} from './flow661.mjs'
import {references659} from './parents659.mjs'
// Campaign driver: a leg cannot advance on simulated generic VP alone.
export function bridge666(name){
 const deck=records626(),flow=flow661(),c=campaign659(deck,name),order=order651[name];let previous=null
 function current(){const leg=c.next();if(!leg)return null;const plan=flow.outline(leg.sheet);return {...leg,plan,previous,maps:references659(deck,plan.record)}}
 async function run(input){const results=[];while(c.next()){const n=c.next().sheet;
   const leg=current(),o=await input(leg);if(!o)return {results,pending:n}
   const result=o.reviewedWinner?{winner:o.reviewedWinner,reviewOnly:true}:await flow.play(n,o);if(!result.winner)return {results,pending:n,decision:result.pending||result.requires||leg.plan.record.text}
   const ships=result.units||result.states?.at(-1)?.units||o.facts?.ships||[]
   const verdict=name==='corribra'&&['a','d'].includes(result.winner)?leg.setup.teams[result.winner==='a'?0:1]:result.winner
   try{c.finish(n,verdict,{ships,...o.facts})}catch(e){return {results,pending:n,decision:e.message}};previous={sheet:n,ships,result};results.push(previous)
  }return {results,history:c.history()}}
 return {current,run}
}
