// Warp Rift 28 pp18–19, Looting the Hulk B. Never infer recovery from
// an ordinary disengagement or a hulk's survival from absent scenario data.
export function perimeterScore(g,atk,crippled){
 const losses=[0,0],h=g.perimeter33
 for(const u of g.units){
  if(u.team!==0&&u.team!==1)continue
  const fleet=u.ships.filter(s=>!s.fixed&&!s.perimeterHulk)
  if(!fleet.length)continue
  if(u.escort){
   const dead=fleet.filter(s=>s.dead).length
   losses[u.team]+=dead===fleet.length?2:dead*2>=fleet.length?1:0
  }else for(const s of fleet)losses[u.team]+=s.dead?2:crippled(s)?1:0
 }
 const tech=g.ships.reduce((v,s)=>v+(s.team===atk&&s.edge33&&!s.dead?(s.tech33||0):0),0)
 const tow=h?.towedOff===true&&!h.destroyed?4:0
 const held=h?.destroyed===false&&h.exhausted===false&&h.off===false&&!tow?2:0
 const points=[losses[1],losses[0]]
 points[atk]+=tech+tow;points[1-atk]+=held
 return {points,tech,tow,held,losses,winner:points[0]===points[1]?null:points[0]>points[1]?0:1}
}
export function perimeterReport(g,atk,crippled){
 const {points,tech,tow,held}=perimeterScore(g,atk,crippled)
 return `Draft · ${points.join(' : ')} · ${g.perimeter33?`tech +${tech} · tow +${tow} · guard +${held}`:'losses only · hulk unresolved'} · no awards`
}
