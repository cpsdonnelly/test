// Source decisions travel with the rehearsal, not as global overrides in the game.
import {records626} from './records626.mjs'
import {flow661} from './flow661.mjs'
import {bridge666} from './bridge666.mjs'
export function dispatch673(){
 const deck=records626(),f=flow661()
 function request(n,o){const plan=f.outline(n),r=plan.record
  if(plan.blocked)return {pending:plan.blocked}
  if(o.frames)return null
  const need=[];if(!o.lists)need.push('rosters');if(![0,1].includes(o.first)&&!r.first)need.push('initiative');if(!o.layout&&!o.regions?.length&&!(n===80&&o.entryRadius>0)&&!o.edges&&r.illustrationOnly&&!o.confirmLayout&&!plan.base)need.push('setup');if(r.tournament&&!r.limits.includes(o.setup?.limit))need.push('pack points')
  if(need.length)return {pending:need,source:r.text}
  return null
 }
 async function mission(n,o){const missing=request(n,o);if(missing)return missing;const out=await f.play(n,o);const r=f.outline(n).record
  return {...out,reviewOnly:true,source:r.text,manualClauses:r.sourceRules?.['Special rules'],pending:out.winner?null:out.pending||r.sourceRules?.['Victory conditions']||r.code_rules}}
 return {mission,request,campaign:bridge666,deck}
}
