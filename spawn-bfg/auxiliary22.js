// C2–6: no auxiliary roster definition. Do not assign or award by inference.
const games={fan10103:2,fan90041:3,fan10061:4,fan90056:5,fan10171:6}
export function missionAux(g){return games[g.scen]||0}
export function command22(g,t){return g.ships.find(s=>s.team===t&&s.command843)||g.cmd?.[t]?.ship||g.ships.find(s=>s.team===t&&s.cmd)}
export function track22(g,ld){
 for(const t of [0,1]){
 const s=command22(g,t);if(!s)continue
 s.command843=true
 const now=ld(s);if(!Number.isFinite(now))continue
 if(now<s.peak843)s.dropped843=true
 s.peak843=Math.max(now,s.peak843??now)
 }
}
export function commandPoint22(g,t){const s=command22(g,t)
 return Number(!!s&&!s.exposed843&&!s.loss843&&!s.dropped843&&!s.bridge&&!s.crit?.ldLoss&&!s.crit?.circuit&&!s.commandLost79&&!s.dead)}
export function reportAux(g){return (missionAux(g)===6?'\nCommand Ld · '+[0,1].map(t=>(command22(g,t)?.name||'No command ship')+' +'+commandPoint22(g,t)+' BP').join(' / '):'')+'\nAuxiliary bonuses omitted · no roster defined'}
