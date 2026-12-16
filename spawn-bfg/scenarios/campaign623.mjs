// Branches that are explicit in the scenario texts. Never apply to a saved player career.
export function campaign623(sheet,result,facts){
 switch(sheet){
 case 29:return result==="a"?{formerDefenderFuel:true}:result==="d"?{formerAttackerDamage:true}:null
 case 154:return {next:155,escortAllowance:{side:result,points:500}}
 case 155:return {next:facts.orkBoarded?156:157}
 case 156:if(result==='ork')return {campaign:'ork'};return facts.thebesSaved?{gorkDoomed:true}:{next:157}
 case 157:return {imperial:facts.gutztoofDisengaged?'draw':result==='imperial'?'win':'loss',ork:facts.gutztoofDisengaged?'loss':result==='ork'?'win':'loss'}
 case 92:if(facts.planetDestroyed){const d=facts.worldRoll;if(!Number.isInteger(d)||d<1||d>6)throw Error('need post-battle roll');return {world:d<=2?'uninhabited':d<=4?'agri':'mining'}}break
 case 103:if(result==='imperial')return {optional:86,forces:'surviving reinforcements'};break
 case 131:return {next:132,advantage:result==='draw'?null:result.split(':')[0]}
 case 132:return {next:133,advantage:result==='draw'?null:result}
 }
 return null
}
export function reinforcement623(turn,enemyOnly,other,roll){
 if(![turn,other,roll].every(Number.isInteger)||turn<1||roll<1||roll>6)throw Error('reinforcement roll')
 return roll+(enemyOnly?2:0)+other>=8-turn
}
// Corribra (Planet Killer). Campaign outcomes consume base-game winners rather than narrative outcomes.
export function corribra629(){
 const ledger={},order=[179,178,180,160,182],base=['blockade','bait','clash','clash','fleet']
 function next(){let i=Object.keys(ledger).length,n=order[i];if(!n)return {winner:ledger[182]}
 const limits=[ [400,800],[500+(ledger[179]==='imperial'?100:0),750],[700,700],[1000+(ledger[178]==='imperial'?200:0),1000+(ledger[178]==='chaos'?200:0)-(ledger[180]==='eldar'?200:0)],[2000,2000] ][i]
 return {sheet:n,base:base[i],limits,teams:[n===180?'eldar':'imperial','chaos'],cruisersOnly:i<3,freeReinforcementVP:n===178&&ledger[179]==='chaos'?1:0,eldarAllowance:n===182?500:0,restricted:n===182&&ledger[160]!=='draw'?{side:ledger[160]==='imperial'?'chaos':'imperial',exclude:['battleship','heavy cruiser','battlecruiser']}:null}}
 return {next,finish(sheet,winner){const b=next();if(!b.sheet||sheet!==b.sheet||![...b.teams,'draw'].includes(winner))throw Error('wrong campaign leg');ledger[sheet]=winner;return next()}}
}
export function belis629(side){
 const die=d=>{if(!Number.isInteger(d)||d<1||d>6)throw Error('D6 required');return d},imperial=side==='imperial'
 return {limit:2000,refitLimit:200,refittedCost:pts=>pts*1.1,after:stronghold=>({extraAppeal:1,extraRepair:stronghold?1:0}),
 appeal(kind,roll,d6,points,allies=[]){if(die(roll)<5)return null;const d=die(d6)
 if(kind==='marine'&&imperial&&!allies.includes('demiurg'))return d<3?null:d===6?{barge:1}:{strikeCruiser:d===5?2:1}
 if(kind==='demiurg'&&!(imperial&&allies.includes('marine')))return d<2?null:d===6?{stronghold:1}:{bastion:d===5?2:1}
 if(kind==='dark'&&!imperial)return d<3?null:{limit:75*die(points)}
 throw Error('ineligible alliance')},betray:(a,b)=>!imperial&&die(a)+die(b)>=11?{control:'imperial',immediate:true,disengage:true,remove:true}:null}
}
export function antioc630(sheet,x){
 if(sheet===120){const a=x.cruisersLost===2||x.attalidLostWithoutTeleport,d=x.routed&&x.attalidAboard;return {winner:a&&d?'draw':a?'a':d?'d':null,renown:a!==d?1:0}}
 if(sheet===121){const vp=s=>s.normal+.25*s.lostCarrierValue+.1*s.crippledCarrierValue;return {a:vp(x.a),d:vp(x.d)}}
 if(sheet===129)return {extraAssault:x.fortBoarded?2:x.fortDestroyed?1:0,renown:x.hulkBoardingWon?2:x.hulkDestroyed?1:0}
 return null
}
export function elaysion632(sheet){
 switch(sheet){case 123:return {base:118,attacker:665,defender:1990}
 case 126:return {base:30,attacker:1485,defender:875,convoy:390,transportVP:[10,20],heavyPerStandard:3,maxSpecial:3}
 case 128:return {base:'clash',suggested:true,attacker:['Aegis','Achilles'],defender:['Bloodlust']}}
}
export function renown632({identified,escapedGroup,escapedEscort,wiped}){
 if(wiped)return {side:'d',renown:1}
 if(identified===1&&escapedGroup)return {side:'a',renown:2}
 if(identified===1&&escapedEscort||identified>=.5&&escapedGroup)return {side:'a',renown:1}
 return null
}
export function kotol646(){const defence=new Map,advance=new Map;let winner=null;return (attacker,defender,result)=>{if(winner)throw Error('campaign over');const i=advance.get(attacker)||0;if(result==='a'){advance.set(attacker,i+1);if(i===4)winner=attacker}else if(result==='d')defence.set(defender,(defence.get(defender)||0)+[3,3,2,1,2][i]);return {winner,defenders:[...defence].sort((a,b)=>b[1]-a[1]),next:advance.get(attacker)+1||1}}}
