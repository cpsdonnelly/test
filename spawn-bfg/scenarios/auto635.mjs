import {regions674,windows674} from './edges674.mjs'
import {adapter669,layout669} from './adapter669.mjs'
// Private draft simulator. Runs the real local battle exported by Sharp's worker, never a training record.
// Explicit roster and terrain decisions rather than falling back to a guessed faction.
import {records626} from './records626.mjs'
export async function fight635(a,id,options){
 const deck=records626(),r=deck.ids.get(id)||deck.codes.get(id)
 if(!r||!r.reviewOnly||r.blocked&&![123,126,128].includes(r.sheet)||r.approved)throw Error('review draft only')
 const {lists,first,layout,turnLimit}=options
 if(![0,1].includes(first)||lists.length!==2)throw Error('supply both lists and first player')
 const [cx,cy]=(options.table||r.table).map(v=>v/2);const base=options.parent||'fleet',before=a.G,prior=globalThis.bfgBench,settings=[globalThis.bfgAtk,globalThis.bfgMind,globalThis.bfgSnap,globalThis.bfgScen,globalThis.bfgAuto]
 const B={scen:base,lists:structuredClone(lists),left:1,mode:0,review635:!options.native,first,caps:options.caps,restricted:!!options.regions?.length,placed:options.placed,onTurn:options.onTurn,inside:regions674(options.regions||[]),turnLimit:turnLimit??r.turns??10}
 const table=windows674(options.regions||[],layout||r.map,options.table||r.table)
 if(layout==null&&r.illustrationOnly)throw Error('explicit geometry required')
 B.zones=layout669(options.table||r.table,table,options)
 if(!options.native&&![0,1].every(t=>B.zones.some(z=>z.team===t)))throw Error('requires entry controller')
 try{
  globalThis.bfgBench=B;globalThis.bfgAtk=0;globalThis.bfgMind=['heur','heur'];globalThis.bfgSnap=null
  a.setup({scen:base,auto:true,atk:0});B.lists=B.lists.map((v,i)=>typeof v==='string'?a.defaultBuild(i,v,true):v);a.G.build={lists:B.lists};for(const [i,v] of B.lists.entries()){v.team=i;if(!v.units?.length||a.buildWhy(v))throw Error('invalid draft roster '+i)}
  a.newGame();await a.scenarioPhase();await new Promise(resolve=>setTimeout(resolve,0));if(!B.done)throw Error('incomplete battle')
  const g=B.games.at(-1),units=a.G.ships.map((s,i)=>({...options.tags?.[i],id:s.id??String(i),side:s.team?'d':'a',x:cx+10*s.x,y:cy+10*s.z,points:s.pts,exit:s.exit676??options.tags?.[i]?.exit,opposite:s.exit676?options.escapeEdge===s.exit676:options.tags?.[i]?.opposite,disengaged:!!s.disengaged,dead:s.dead,off:!!(s.disengaged||s.off),damaged:s.hp<s.maxHp,transport:s.transport||options.tags?.[i]?.transport,crippled:a.crippled(s)}))
  const review=deck.start(r.id);const points={a:g.vpImp,d:g.vpChaos}
  const seat=/^SEAT([01]) WINS/.exec(a.G.result||'')
  const parentWinner=seat?(seat[1]==='0'?'a':'d'):a.G.result==='STALEMATE'?'draw':null
  if(options.native&&parentWinner&&[128,160,178,179,180,182].includes(r.sheet))options={...options,facts:{...options.facts,baseWinner:parentWinner}}
  const adjudicate=options.adjudicate??(()=>adapter669(r,review,units,points,g.turns,options))
  return {id:r.id,units,points,turns:g.turns,reviewOnly:true,winner:adjudicate?adjudicate({review,units,points,record:r}):null}
 }finally{a.setup(before);globalThis.bfgBench=prior;[globalThis.bfgAtk,globalThis.bfgMind,globalThis.bfgSnap,globalThis.bfgScen,globalThis.bfgAuto]=settings}
}
