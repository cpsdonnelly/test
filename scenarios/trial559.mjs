// Blueprint rehearsal only. Requires explicit choices; no implied approval or randomly invented setup.
import {compile} from './parts531.mjs'
export function trial(r,options={}){
 const c=compile(r),need=(ok,msg)=>{if(!ok)throw Error(`${r.id}: ${msg}`)},side=k=>['a','d'].includes(k)
 need(!c.hooks.length,'unimplemented special rules');need(c.order.length===2,'deployment order needed');const first=side(c.first)?c.first:options.first;need(side(first),'choose first side')
 const pieces=c.layout(options.terrain),contacts=c.contacts(),units=[],ids=new Set,used=[],points={a:0,d:0};let phase=0,turn=0,active=null,end=false
 const cap=options.limit??c.turns;need(Number.isInteger(cap)&&cap>=0,'turn limit')
 const rolls={...options.alert};for(const k of ['a','d'])c.special(1,k,rolls[k]);
 const setup=()=>({turn,active,deploy:c.order[phase],end,points:{...points},pieces,contacts:contacts.visible(),units:units.map(s=>({...s}))})
 function add(s){need(s.id&&!ids.has(s.id)&&Number.isFinite(s.points)&&s.points>=0,'unit');need(points[s.side]+s.points<=r.sides[s.side].points,'over budget');ids.add(s.id);points[s.side]+=s.points;units.push({...s})}
 function deploy(s){need(phase<2&&s.side===c.order[phase],'out of order');need(c.place(s.side,s.x,s.y,s.facing,units.filter(u=>u.side!==s.side)),'illegal position');add(s)}
 function advance(){need(!end,'finished');if(phase<2){phase++;if(phase===2){turn=1;active=first}}else if(active===first)active=first==='a'?'d':'a';else if(cap&&turn>=cap){end=true;active=null}else{turn++;active=first}return setup()}
 function entry(s,roll){need(!end&&active===s.side&&turn,'wrong side');const e=c.arrivals(active,turn,roll,used).find(e=>e.id===s.id);need(e,'not available');const [w,h]=r.table,{x,y}=s;need(x>=0&&x<=w&&y>=0&&y<=h&&({left:x===0,right:x===w,top:y===0,bottom:y===h,nw:!x&&!y,ne:x===w&&!y,sw:!x&&y===h,se:x===w&&y===h})[e.edge],'wrong edge');add(s);used.push(s.id)}
 function status(){need(active,'no turn');return c.special(turn,active,rolls[active])}
 function score(states=[]){need(turn,'not started');const m=new Map;for(const s of states){need(ids.has(s.id)&&!m.has(s.id),'unknown or duplicate result');m.set(s.id,s)}const state={turn,end,entry:options.entry,units:units.map(u=>({...u,...m.get(u.id),side:u.side,points:u.points,type:u.type,manifest:u.manifest,capacity:u.capacity}))};const vp=c.score(state);return c.outcome?{vp,...c.outcome(state)}:{vp,winner:end?c.result(vp):null}}
 return {setup,deploy,advance,status,entry,score,finish(){need(active,'no turn');end=true;active=null}}
}

// Deliberately separate from trial(): fragments cannot authorize a full rehearsal.
import {hooks583} from './bbgm583.mjs'
export function review583(r){return hooks583(r,compile(r))}
