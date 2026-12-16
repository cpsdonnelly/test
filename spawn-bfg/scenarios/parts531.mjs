import {folio619} from './folio619.mjs'
import {tournament617} from './tournament617.mjs'
import {land577} from "./land577.mjs"
import {planet576} from './planet576.mjs'
import {outcome565,through565} from './outcome565.mjs'
import {validate552} from "./validate552.mjs"
// Blueprint interpreter. Does not admit a record into the live scenario list.
import {environment} from "./environment550.mjs"
import {planner} from './placement543.mjs'
import {parse,svg} from '../atlas/draw.mjs'
export function compile(r){
 if(r.manual)return folio619(r)
 validate552(r)
 const [W,H]=r.table,valid=x=>{if(!x)throw Error('invalid record '+r.id)}
 valid(/^\d{5}$/.test(r.code)&&r.source&&r.title&&r.id&&W>0&&H>0&&(r.objectives.length||r.reviewOnly&&r.tournament||r.reviewOnly&&r.planet||r.outcome?.count==='maskedCargo'||r.reviewOnly&&r.subplots===2&&r.code_rules?.includes('subplotTable')))
 for(const k of ['a','d'])valid(r.agreeEqual||r.sides[k].points>=0)
 const items=parse(r.map),zones=[],terrain=[]
 for(const {op,n,label} of items){const [x,y,w,h]=n;valid(x>=0&&y>=0&&x<=W&&y<=H&&'abropclvh'.includes(op));if('abr'.includes(op))valid(w>0&&h>0&&x+w<=W&&y+h<=H);if(op==='c')valid(w>0);('ab'.includes(op)?zones:terrain).push({op,x,y,w,h,label})}
 for(const o of r.objectives)valid(['exit','destroy','protect','hold','board','survive','bombard','capture'].includes(o.kind)&&['a','d'].includes(o.side))
 function score(g){const vp={a:0,d:0};for(const o of r.objectives){for(const s of g.units){if(o.target&&o.target!==s.id&&o.target!==s.type||o.units&&s.type!==o.units)continue;
 const live=!s.dead&&!s.off,own=s.side===o.side,hit=o.kind==='destroy'?!own&&s.dead:o.kind==='exit'?own&&through565(s,o.edge,g.entry):o.kind==='protect'?own&&!s.dead&&g.end:o.kind==='survive'?own&&live&&g.turn>=o.until:o.kind==='board'?s.boardedBy===o.side:o.kind==='capture'?s.capturedBy===o.side:o.kind==='hold'?own&&live&&g.end&&Math.hypot(s.x-o.x,s.y-o.y)<=o.radius:o.kind==='bombard'&&own?s.assault:0;
 if(hit){let pts=String(s.crippled&&o.crippledVP!=null?o.crippledVP:o.vp);const v=pts.endsWith('%')?s.points*parseFloat(pts)/100:pts.startsWith('x')?s.points*Number(pts.slice(1)):Number(pts);valid(Number.isFinite(v));vp[o.side]+=v*Number(hit)}
 }}return vp}
 function deployed(side,x,y){return zones.some(z=>z.op===(side==='d'?'b':side)&&x>=z.x&&x<=z.x+z.w&&y>=z.y&&y<=z.y+z.h)}
 function special(turn,side,roll){const out={entries:[],ld:0,orders:true,loaded:true};for(const rule of r.special||[]){const [kind,k,t,edge]=rule.split(':');if(k!==side)continue;if(kind==='reserves'&&turn===Number(t.replace('turn','')))out.entries.push(edge);if(kind==='alert'){valid(Number.isInteger(roll)&&roll>=1&&roll<=6);if(turn<=roll)out.ld+=Number(t.replace('Ld',''))};if(kind==='noOrders'&&turn===1)out.orders=false;if(kind==='unloaded'&&turn===1)out.loaded=false}return out}
 return {...tournament617(r),...land577(r),...planet576(r),...outcome565(r.outcome),...environment(r,terrain),...planner(r,zones),zones,terrain,score,deployed,special,turns:r.turns??10,preview:svg({sheet:r.sheet,frame:r.table,drawing:r.map},r.title,r.stated||[]),hooks:r.code_rules||[]}
}
