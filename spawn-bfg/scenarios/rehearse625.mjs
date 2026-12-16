import {force655} from './force655.mjs'
import {objectives645} from './objectives645.mjs'
import {library639} from './library639.mjs'
// Source-led table rehearsal for every family, including sheets without an automatic adjudicator.
// No room, matchmaking or AI hooks. The caller supplies tabletop decisions, not free default rules.
import {compile} from './parts531.mjs'
export function rehearse625(record){
 if(record.approved||!record.reviewOnly)throw Error('drafts only')
 const force=force655(record,{}),model=compile(record),[w,h]=record.table,book=record.sourceRules||{},notes=[],pieces=new Map(),vp={a:0,d:0},queue=[]
 const game=model.session?.();let turn=0,side=null,stage='muster',result=null,first=null
 const require=(ok,msg)=>{if(!ok)throw Error(msg)},inside=p=>Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=0&&p.y>=0&&p.x<=w&&p.y<=h
 const read=()=>({stage,side,turn,first,result,vp:{...vp},units:Array.from(pieces.values(),u=>({...u})),pending:queue.map(t=>({...t})),notes:notes.slice()})
 function command(e){
  require(stage!=='settle'||['resolve','ruling'].includes(e.kind),'settling');require(!result&&!record.blocked,record.blocked||'battle ended')
  const unit=pieces.get(e.id),live=unit&&!unit.dead&&!unit.off
  switch(e.kind){
   case 'muster':require(!turn&&!unit&&e.id!=null&&['a','d'].includes(e.side)&&Number.isFinite(e.points)&&e.points>=0,'roster');force.add(e);pieces.set(e.id,{...e,reserve:true});break
   case 'deploy':require(live&&unit.reserve&&inside(e)&&!queue.some(q=>q.id===e.id&&q.turn>turn),'placement');if(!turn&&model.place&&record.manual)require(model.place(unit.side,e.x,e.y)!==false,'outside deployment zone');Object.assign(unit,{x:e.x,y:e.y,facing:e.facing,reserve:false});break
   case 'start':require(!turn&&['a','d'].includes(e.first)&&(!record.first||record.first===e.first),'first turn');first=side=e.first;turn=1;stage='action';break
   case 'reserve':require(live&&unit.reserve&&Number.isInteger(e.turn)&&e.turn>turn&&!queue.some(q=>q.id===e.id),'arrival');queue.push({...e});break
   case 'move':require(turn&&live&&!unit.reserve&&inside(e),'move');Object.assign(unit,{x:e.x,y:e.y,facing:e.facing??unit.facing});break
   case 'exit':require(turn&&live&&!unit.reserve&&['left','right','top','bottom'].includes(e.edge),'edge');Object.assign(unit,{exit:e.edge,off:true});break
   case 'damage':require(turn&&live&&!unit.reserve,'target');if(e.destroyed)unit.dead=true;else unit.crippled=true;break
   case 'board':require(turn&&live&&!unit.reserve&&['a','d'].includes(e.side)&&unit.side!==e.side,'boarding');unit.boardedBy=e.side;if(e.capture)unit.capturedBy=e.side;break
   case 'next':require(turn&&stage==='action','not in play');if(side===first)side=side==='a'?'d':'a';else if(model.turns&&turn>=model.turns)stage='settle';else{side=first;turn++}break
   case 'resolve':{
    require(turn,'not in play');for(const s of ['a','d'])require(Number.isFinite(e.points?.[s]??0),'VP');const end=!!e.end||stage==='settle';const r=game?.apply({facts:{...e.facts,turn},points:e.points,event:e.event,end});for(const s of ['a','d'])vp[s]+=e.points?.[s]??0
    result=r?.winner??null;if(end||result)stage='settle';break}
   case 'ruling':require(e.source&&e.result&&turn,'cite rule');result=e.result;break
   default:throw Error('unknown action')
  }
  if(e.kind==='deploy'){const i=queue.findIndex(q=>q.id===e.id);if(i>=0)queue.splice(i,1)}
  notes.push({...e,atTurn:turn});return read()
 }
 return {force,objectives:objectives645(),special:library639(record,model),read,command,model,book,source:record.text,preview:model.preview}
}
