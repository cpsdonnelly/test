// Distant Darkness, Chapter 2. Facts are from one resolved action plus retained mission flags.
export function dark621(n,x){
 const outcome=(ok,lost)=>ok&&lost?'draw':lost?'loss':ok?'win':x.end?'loss':null
 switch(n){
 case 136:return outcome(x.packet&&x.bothAlive&&(x.bothEscaped||x.imperialsGone),x.tauLoss)
 case 137:case 139:return x.enemiesDestroyed&&!x.tauLoss?'major':outcome(x.enemiesDestroyed,x.tauLoss)
 case 138:return outcome(x.escapedTransports>=2)
 case 140:return outcome(x.boardingWins>=3&&x.capitalsBoarded>=2)
 case 141:case 146:return outcome(x.intactAtField,x.shuttleLost)
 case 142:if(x.enemiesDestroyed&&!x.tauLoss)return 'major';if(x.tauLoss)return outcome(x.enemiesDestroyed,true);if(x.allOff)return x.survival>.5?'losing draw':x.survival<.5?'winning draw':null;return null
 case 143:return outcome(x.heroesAlive&&x.larshiDestroyed===2,x.heroLost)
 case 144:return outcome(x.rescueTeleport,x.heroLost||x.eldarLost)
 case 145:return outcome(x.protectors===5&&x.necronsGone,x.protectors<5)
 case 147:return outcome(x.launch,x.tauLoss)
 case 148:return outcome(x.oppositeEscapes===5,x.protectorLost)
 case 149:return x.lytanDead?'empire':x.heroesAlive&&x.lytanRescued?'heroes':null
 case 150:return outcome(x.fullTurnDockedVisible&&x.departed&&!x.dockDestroyed,x.dockDestroyed)
 case 151:return outcome(x.enemiesDestroyed,x.tauLoss||x.eldarLost)
 case 152:return outcome(x.castellanEscaped)
 case 153:return outcome(x.suppliesEscaped,x.hunterLoss)
 default:return null
 }
}
export function darkEvents(n,x,e){
 const y={...x};if(!e)return y
 if(n===136&&e.distance<=10&&e.ldPassed)y.packet=true
 if(n===147&&e.launch){if(![10,15].includes(e.agreedRange))throw Error('confirm 10 vs 15 cm from conflicting sections');if(!e.groups||e.groups.length!==2||!e.groups.every(g=>g.some(d=>d<=e.agreedRange)))throw Error('outside launch distance');y.launch=true}
 if(n===153){if(e.contact&&e.roll>=(e.sheva?3:4)&&e.roll<=6&&e.ship!=null)y.carrier=e.ship;if(e.disengaged&&e.ship!=null&&e.ship===y.carrier)y.suppliesEscaped=true}
 return y
}
