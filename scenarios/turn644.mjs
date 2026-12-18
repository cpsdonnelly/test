// Data-driven review turn dispatcher. A missing source decision pauses the replay rather than guessing it.
export function process644(deck,id,frames){
 const match=deck.start(id),states=[]
 for(const frame of frames){
  for(const e of frame.actions){const s=match.event(e);if(s.result)return {winner:s.result,states:[...states,s]}}
  const state=match.event({kind:'resolve',facts:frame.facts,points:frame.points,event:frame.event,end:frame.end})
  states.push(state);if(state.result)return {winner:state.result,states}
  if(frame.end){const winner=frame.observations?match.settle(frame.observations):null;return {winner,states,requires:winner?null:match.book['Victory conditions']||match.source}}
  match.command({kind:'next'})
 }
 return {winner:null,states,requires:'next action'}
}
