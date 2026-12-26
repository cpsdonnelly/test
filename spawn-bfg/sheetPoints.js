/* Existing sheet rules. Divisors use the table's VP rounding, not floating point. */
export const awards={
 5:{breakthrough:true},81:{garrison:true},82:{garrison:true},96:{captured:true},9:{raid:50},22:{command:true},30:{byValue:true},
 40:{cargoOnly:true},45:{loot:true},41:{defenceOnly:true},48:{escape:2},51:{prize:200},
 65:{rout:true},74:{leaveFree:true},69:{capture:true},89:{fled:4},73:{boardingPrize:true},85:{warship:2},105:{escape:2,damaged:10,armada:true},
 117:{denySalvage:true,cripple:2},121:{carrier:true},126:{guidus:true},
 /* fledLost: a defender who disengages is lost, one who leaves by its own exit is not. */
 162:{fledLost:true},
 165:{saved:70,lost:35},185:{runner:2,damaged:4}
}
export function freightLoss(rule,ships,hurt){
 if(rule.guidus||rule.byValue)return ships.reduce((v,s)=>v+(s.dead?s.pts:!s.escort&&hurt(s)&&!s.escaped?Math.floor(s.pts/4):0),0)
 return rule.lost?rule.lost*ships.filter(s=>s.dead).length:0
}
export function sheetTotal(g,rule,team,atk,def,v,{shipPts,hurt,fractionVP,relicScore,carrier,breakthrough,cargo,loot}){
 if(rule.commerce){
  const driven=!g.ships.some(s=>s.team===atk&&!s.off&&!s.dead&&!s.disengaged)
  let points=team===atk?0:v
  for(const s of g.ships)if(s.freight683&&s.team===def){
   const holds=!s.dead&&(s.escaped||driven&&!s.off&&!s.disengaged)
   if(team===atk?s.dead:holds)points+=100+(s.fit691||0)
  }
  return points
 }
 if(rule.defenceOnly)return g.ships.reduce((sum,s)=>sum+(s.team===def&&(team===def?s.escaped&&!s.dead:s.dead)?shipPts(s):0),0)
 if(rule.runner&&team===atk)for(const s of g.ships){
  if(s.team===team&&s.escaped&&!s.dead)v+=fractionVP(shipPts(s),hurt(s)?rule.damaged:rule.runner)
 }
 if(rule.boardingPrize&&team===def)for(const s of g.ships)if(s.boardingPrize&&s.boardedHulk)v+=relicScore(s,true)
 if(rule.prize&&g.prize965===team)v+=rule.prize
 if(rule.breakthrough)v+=breakthrough(team)
 if(rule.loot)v+=loot(team)
 if(rule.garrison&&team===def)v+=g.ships.reduce((n,s)=>n+(s.garrison&&!s.dead?shipPts(s):0),0)
 /* The side whose fleet did not destroy the captured cruiser scores double its value. */
 if(rule.captured)for(const s of g.ships)if(s.captured&&s.dead&&s.killer776!==team)v+=s.prizeValue
 if(cargo&&team===def)v+=rule.guidus||rule.byValue?cargo.delivery1046:cargo.saved*(rule.saved||0)
 for(const s of g.ships){
  if(s.team===team){
   if(team===def&&s.escaped&&!s.dead){
    if(rule.escape)v+=fractionVP(shipPts(s),rule.damaged&&hurt(s)?rule.damaged:rule.escape)
    if(rule.warship&&!s.transport)v+=rule.warship*shipPts(s)
   }
   continue
  }
  if(rule.carrier)v+=carrier(s)
  if(rule.cripple&&team===def&&!s.dead&&!s.escort&&hurt(s))v+=fractionVP(shipPts(s),rule.cripple)
  if(rule.command&&s.cmd)v+=relicScore(s,s.dead)
 }
 return v
}

/* One claim ledger, with the original separate criteria for a surviving wreck and a seized installation. */
export const claims={
 fan90056:{kind:'moon',value:345},fan90041:{kind:'wrecks',value:200},fan90036:{kind:'wrecks',value:75},
 fan10061:{kind:'star',value:450},fan70016:{kind:'codes',value:400},
 fan50051:{kind:'base'},fan90105:{kind:'sunk'},fan70011:{kind:'haul'},fan10141:{kind:'road'}
}
export function claimScore(g,team,handlers){
 const rule=claims[g.scen]
 if(!rule)return null
 switch(rule.kind){
  case 'moon':return g.owner845===team?rule.value:0
  case 'wrecks':return handlers.wrecks(team)*rule.value
  case 'star':return g.wreck840?.claim840===team&&!g.wreck840.gone?rule.value:0
  case 'codes':return g.claim779===team?rule.value:0
  default:return handlers[rule.kind](team)
 }
}
