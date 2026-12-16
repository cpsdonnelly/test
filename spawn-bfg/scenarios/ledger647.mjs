export function ledger647(n,x){
 if(n===208)return x.baseDestroyed||x.piratesGone?'imperial':x.renown>50?'pirate':null
 if(n===209&&x.idea===2&&x.target>0&&Math.max(x.a,x.d)>=x.target)return Math.min(x.a,x.d)>=x.target?'draw':x.a>x.d?'a':'d'
 if(n===57&&x.flagLost)return 'd'
 if(!x.end)return null
 const cmp=(a,d)=>!Number.isFinite(a+d)?null:a===d?'draw':a>d?'a':'d'
 const tally=(units,fn)=>units.reduce((sum,s)=>sum+fn(s),0)
 switch(n){
 case 5:return cmp(x.a+x.damagedCargoValue*.1,x.d+50*(x.exitedCruisers+x.exitedSquadrons150+x.exitedTransports))
 case 6:return cmp(x.a+x.gateA,x.d+x.gateD)
 case 29:return x.station?cmp(x.a+(x.station==='dead'?150:x.station==='crippled'?113:0),x.d+(x.station==='intact'?150:0)):null
 case 42:return cmp(x.a+x.orbitValue,x.d+x.disengagedValue*.1)
 case 57:return !x.assault&&x.turn>=10?'d':x.assault&&x.flagExit&&x.nonSunward?(2*x.capitalsExited>=x.capitals?'a':'a:pyrrhic'):null
 case 62:return x.survival===0?'annihilated':x.survival===30?'attacker':x.survival===60?'convoy':x.survival===90?'critical attacker defeat':null
 case 88:case 100:case 119:case 166:return cmp(x.a,x.d)
 case 93:return x.depotsLost!=null?x.depotsLost>=3?'tau':'imperial':null
 case 207:return x.total>0?100*x.exits>=75*x.total?'eldar':100*x.exits>=66*x.total?'eldar:marginal':2*x.exits>=x.total?'attacker:marginal':'attacker':null
 case 209:return [2,5].includes(x.idea)?cmp(x.a,x.d):null
 case 33:return cmp(x.crippledD+2*x.destroyedD+x.tech+4*Number(x.towed),x.crippledA+2*x.destroyedA+2*Number(x.intactWithTech))
 case 65:{const pts=u=>tally(u,s=>s.dead||s.off&&s.damageFraction<.5?s.points:0);return x.aShips&&x.dShips?cmp(pts(x.dShips),pts(x.aShips)):null}
 case 99:{const pts=u=>tally(u,s=>{const table={large:[30,60],small:[15,30],airbase:[5,15]}[s.type];return table?(s.captured?table[1]:s.dead?table[0]:0):s.vp*(s.captured?1.5:1)});return x.aShips&&x.dShips?cmp(pts(x.dShips),pts(x.aShips)):null}
 case 71:if(x.planetKillerDestroyed)return 'imperial:major';if(x.escaped>=0&&x.escaped<=15&&typeof x.belatisDestroyed==='boolean')return (x.belatisDestroyed?['chaos','chaos:minor','draw']:['draw','imperial:minor','imperial'])[x.escaped<=5?0:x.escaped<=10?1:2];return null
 case 87:return x.escaped?x.boarded?'chaos:minor':'chaos:major':x.destroyed?x.boarded?'knights:major':'knights:minor':'draw'
 case 110:if(!(x.layers>0&&x.lost>=0&&x.lost<=x.layers&&x.inZone>=0))return null;return x.inZone>=15?x.lost===x.layers?'draw':x.lost?'a:minor':'a:major':x.lost===x.layers?'d:major':!x.lost&&x.inZone>=10?'a:minor':'d:minor'
 case 104:return x.imperial<230?x.grandLost?'chaos:major':'chaos:marginal':x.imperial>230?x.grandLost?'imperial:marginal':'imperial:major':null
 case 121:return cmp(x.a+.25*x.lostD+.1*x.crippledD,x.d+.25*x.lostA+.1*x.crippledA)
 default:return null
 }
}
