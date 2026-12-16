// Reusable source objectives. Caller submits the event stream after contact resolution.
export function objectives645(){
 const items=new Map(),exited=new Set(),captured=new Set(),victories=new Map(),unique=new Set()
 function score(side,value){if(!Number.isFinite(value))throw Error('value');victories.set(side,(victories.get(side)||0)+value)}
 function transaction(actions){for(const e of actions){if(e.key&&unique.has(e.key))continue
  switch(e.kind){case 'claim':items.set(e.item,{holder:e.ship,side:e.side,value:e.value});break
   case 'drop':items.delete(e.item);break
   case 'capture':captured.add(e.ship);break
   case 'exit':exited.add(e.ship);break
   case 'points':score(e.side,e.value);break
   default:throw Error('unknown objective transaction')}
  if(e.key)unique.add(e.key)
 }}
 function total(side,escape=false){return [...items.values()].filter(i=>i.side===side&&(!escape||exited.has(i.holder))).reduce((v,i)=>v+(i.value??1),0)}
 return {transaction,total,captured,exited,score:side=>victories.get(side)||0}
}
