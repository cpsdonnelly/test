// BBGM 52, Tactica Voidis pp.85–86. Explicit decisions only, no imported XR victory points.
const need=v=>{if(!v)throw Error('missing planetary scenario input')}
export function planet576(r){const p=r.planet;if(!p)return {};need(r.reviewOnly&&r.code_rules.includes('planetaryDefenceTable')&&p.edge==='left')
 return {planet:{
  budget(pts,rolls){need(Number.isInteger(pts)&&pts>0);const patrols=Math.ceil(pts/p.perPatrol);need(rolls.length===Math.ceil(pts/p.perGrant)&&rolls.every(die));return {exterminators:Math.ceil(pts/p.perExterminator),patrols,grant:rolls.reduce((s,d)=>s+d*10,0),optional:Math.floor(pts*p.spend)}},
  size(d){need(die(d));return d===1?'small':d===6?'large':'medium'},
  patrol(speed,d){need(Number.isFinite(speed)&&speed>0&&die(d));const roll=speed<=20?5:speed===25?4:speed>=30?3:null;return roll?d>=roll:null},
  activate({x,prow,critical,chosen,alive},d){need(Number.isFinite(x)&&x>=0&&[prow,critical,chosen,alive].every(v=>typeof v==='boolean')&&die(d));return alive&&chosen&&prow&&!critical&&x<=p.range&&d>=p.need},
  result({destroyed,allLost,disengaged=[]}){need([destroyed,allLost].every(v=>typeof v==='boolean')&&disengaged.every(k=>['a','d'].includes(k)));const a=destroyed||disengaged.includes('d'),d=allLost||disengaged.includes('a');return a&&d?'conflict':a?'a':d?'d':null}
 }}
}
function die(v){return Number.isInteger(v)&&v>=1&&v<=6}
