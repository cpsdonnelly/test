// Action-end outcomes. Campaign effects are distinct from battle winners.
export function end622(n,x){
 const end=x.end,first=(a,b,u='a',v='d')=>a&&b?'draw':a?u:b?v:null
 switch(n){
 case 53:return end?first(x.horizonA>x.horizonD,x.horizonA<x.horizonD)??first(x.a>x.d,x.a<x.d):null
 case 55:return x.targetsGone?'a':end?'d':null
 case 59:return x.wiped?'patrol':x.startTurn===11&&x.intact?'diasporex':null
 case 60:return first(x.opposite||x.desecrated&&x.destroyedByImperial,x.destroyedByChaos||x.desecrated&&x.daemonExit,x.opposite?'imperial:major':'imperial:minor',x.daemonExit?'chaos:major':'chaos:minor')
 case 67:return first(x.boardedMetis,x.metisDestroyed,'crowe','draw')??(end?'loss':null)
 case 72:return end?x.completed>=2?'tau':x.completed===1?'draw':'loss':null
 case 75:return first(x.cruisersLost===4,x.fortsLost===2||x.fortsLost===1&&x.chaosCapitalLost&&x.lineClear,'chaos','imperial')
 case 84:return end?first(x.a>x.d,x.a<x.d):null
 case 86:return first(x.allImperialsDead,end&&x.turn===8&&x.shipsOnTable>0,'tyranid','imperial')
 case 92:return first(x.planetDestroyed||x.defendersGone,x.blackstoneCrippled||x.attackersGone)
 case 94:return first(x.hulkEscaped||x.ambushersGone,x.damage>15,'imperial','ambushers')
 case 95:return first(x.traitorCaptured||x.endTurnTwo&&x.twinsEntered<2,x.jumpExit||x.wolvesGone,'wolves','navy')
 case 97:return first(x.goodsLocated,x.goodsEscaped,'tau','trader')
 case 98:return first(x.legatusLost,x.survivedDockTurn,'chaos','imperial')??(end?first(x.a>x.d,x.a<x.d):null)
 case 108:return first(x.capturedPremar,x.oppositeExit||x.fearLost,'crowe','premar')
 case 112:return first(x.oppositeExit,x.dead||x.immobile,x.crippled?'lone:marginal':'lone:decisive',x.lossFraction>.5?'enemy:marginal':'enemy:decisive')
 case 116:return first(x.arrivedPoints>0&&x.arrivedPoints<=250&&x.test<=x.ld+(x.arrivedPoints<=100?-1:x.arrivedPoints<=200?0:1),x.solbladeLost,'solblade','tyranid')
 case 154:return end?first(x.shipsA>0,x.shipsD>0):null
 case 155:return first(x.orkBoarded,x.imperialsGone,'imperial','ork')??(end?'draw':null)
 case 156:return first(x.orksDestroyed,x.orkVictory,'imperial','ork')
 case 157:if(x.gutztoofDisengaged)return "draw";return first(x.gorkDestroyed,x.imperialsGone,'imperial','ork')
 case 158:return first(x.palaceRoll>=4,x.attackersGone||x.governorAlive&&x.turn===6&&end)
 case 163:return end?x.escapedValue*2>=x.initialValue?'tyranid':'solblade':null
 case 164:return x.lowOrbit?'a':end?'d':null
 case 165:return end?first(x.a>x.d+70*x.cargoEscaped,x.a<x.d+70*x.cargoEscaped):null
 case 166:return end?first(x.a>x.d,x.a<x.d):null
 case 167:return x.boardedCentre&&x.disengaged>=1?'a':end?'d':null
 case 168:return first(x.eldarEscaped,x.arinaLost,'eldar','ork')
 case 170:return x.informant&&x.arinaExit?"eldar":null
 case 171:return end&&x.sunwardExit?"eldar":null
 case 172:return x.barhadeshDefeated?"akaeris":null
 case 173:return end&&x.arinaSurvives?"eldar":null
 case 174:return x.captainCaptured&&x.escaped?"eldar":null
 case 176:return x.grandCruisersDestroyed===4?'akaeris':null
 case 177:return x.eldarWithdraw?'searcher:minor':x.fieldsSearched===6?'searcher':end?'eldar':null
 case 181:return x.havenLost||x.havenDisengaged?'searcher':end?'eldar:minor':null
 case 183:return first(x.dropSuccess,x.solbladeLost,x.fedFraction<.5?'solblade:major':'solblade',x.fedFraction>=.5?'tyranid:major':'tyranid')
 default:return null
 }
}
