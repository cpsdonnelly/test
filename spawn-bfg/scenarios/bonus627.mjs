// Per-side ledger adjustments, using only the special VP in the folio.
const factors={9:['raidVP',1],10:['gravity',1],13:['tokens',1],17:['gravity',1],26:['bootyNet',1],39:['portMaw',-1],45:['tokens',1],51:['optional',200],105:['exitBonus',1],107:['towed',500],162:['cargoHeld',50],11:['destroyedVP',1],16:['enemyBismarkVP',1],18:['satellites',200],19:['platform',400],22:['flagshipVP',1],23:['wreck',450],24:['controlsMoon',345],27:['cores',50],30:['escapedCargoCost',1],32:['recovered',50],48:['oppositeCost',.5],52:['wrecks',75],73:['boardingHulkVP',1],81:['remainingInstallations',1],82:['remainingInstallations',1],111:['rescued',100]}
export function bonus627(n,x){
 const cmp=(a,d)=>a>d?'a':d>a?'d':'draw'
 if(n===2)return x.primaryDestroyed?'a':x.end?'d':null
 if(n===96&&x.cruiserEscaped)return 'wolves'
 if(n===102)return x.soulDestroyed?'imperial':x.warp&&x.roll&&x.hp?(x.roll>=x.hp?'imperial':'chaos'):null
 if(n===111&&x.allCollectorsDestroyed)return 'attacker'
 if(n===114&&x.hulkDestroyed)return 'imperial'
 if(n===77){const tau=x.likeiEscaped||x.daedalusDestroyed,marine=x.raidWon||x.mantisDestroyed;return tau&&marine?'draw':tau?'tau':marine?'novamarines':null}
 if(n===161&&x.naravonaDestroyed)return 'a'
 if(n===113&&x.carrierKilled&&x.killerEscaped)return 'tyranid'
 if(!x.end)return null
 switch(n){
 case 113:return x.swarmGone&&x.turn<=10?'tau':'draw'
 case 37:case 49:return x.primaryA!=null&&x.primaryD!=null?cmp(x.primaryA,x.primaryD):null
 case 78:return x.score==null?null:x.score<=0?'imperial:major':x.score===1?'imperial:minor':x.score===2?'draw':x.score===3?'chaos:minor':'chaos:major'
 case 68:case 69:return x.returnA!=null&&x.returnD!=null?cmp(x.a+x.returnA,x.d+x.returnD):null
 case 70:case 74:case 90:case 130:case 1:case 12:case 15:case 21:case 25:case 47:case 50:case 96:return cmp(x.a,x.d)
 case 20:return x.salvageA!=null&&x.salvageD!=null?cmp(x.salvageA,x.salvageD):null
 case 35:return x.eggsA!=null&&x.eggsD!=null?cmp(x.eggsA,x.eggsD):null
 case 54:return x.heroesAlive?'tau':x.allTauDestroyed?'eldar':null
 case 56:return x.reliquaryIntact?'chaos':x.lowOrbitKill?x.cruisers?'tau':'draw':null
 case 79:return x.bothSurvive&&x.colonySaved?'tau':x.bothGone&&x.escortPresent?'dark eldar':x.shipLost||x.cityDestroyed?'tau defeat':null
 case 117:return x.crippledCost!=null&&x.fieldD!=null?cmp(x.a+x.crippledCost*.5,x.d-x.fieldD):null
 case 122:return x.past>10?'tyranid:major':x.past>7&&x.past<10?'tyranid:minor':x.past>3&&x.past<7?'draw':x.past<3?'solblade':null
 }
 const factor=factors[n];if(!factor)return null
 const [field,k]=factor,a=x.extraA?.[field],d=x.extraD?.[field];return Number.isFinite(a)&&Number.isFinite(d)?cmp(x.a+k*a,x.d+k*d):null
}
