// One interface for scripted tabletop events and real automatic fleet engagements.
import {records626} from './records626.mjs'
import {process644} from './turn644.mjs'
import {plan638} from './auto638.mjs'
export async function campaign648(legs,seed=1){
 const deck=records626(),results=[],carry=new Map()
 for(const leg of legs){
  const record=deck.ids.get(leg.id)||deck.codes.get(leg.id);if(!record)throw Error('unknown leg')
  if(record.blocked&&![123,126,128].includes(record.sheet)){return {results,pending:record.blocked}}
  const input=leg.configure?leg.configure(carry,results):leg
  const result=input.frames?process644(deck,record.id,input.frames):await plan638(record.id,input).run(seed++)
  if(!result.winner)return {results,pending:result.requires||record.text,partial:result}
  const review=deck.start(record.id),effect=review.model.campaign?.(result.winner,input.facts||{})
  carry.set(record.sheet,{winner:result.winner,effect,units:result.units||result.states.at(-1).units});results.push({...result,effect})
 }
 return {results,carry}
}
