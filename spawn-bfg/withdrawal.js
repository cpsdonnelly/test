/* Board-edge movement and a voluntary disengagement are different actions.
   The Hunt blocks the first and the test/button, not the legacy ship predicate.
   Unknown vessels keep the original early return for prize carriers. */
export const heldDefender=(plan,team,atk,turn)=>team===1-atk&&turn<=plan.holdUntil
export function mayWithdraw(plan,s,atk,turn,{isAI,cargo,grips,ambushed}){
 if(s.staysOn||plan.resvar&&s.demi499)return false
 const defending=s.team===1-atk,attacking=s.team===atk
 if(plan.pincer&&s.freight683&&(s.escort||s.hp>s.maxHp/2))return false
 if(plan.silentStrike||s.prize1159||s.prize1075||plan.fleet==='slot'&&defending)return false
 if(plan.solSeries||s.sol971||s.hive971||s.infiltrate1071||s.taska967)return false
 if(plan.holdAutoDefence&&defending&&isAI(s.team))return false
 if(plan.prizeExit&&attacking)return !!s.prize959
 if(s.freight683&&plan.evacuation||heldDefender(plan,s.team,atk,turn))return false
 if(plan.holdAttack&&attacking||s.runner882||plan.holdDaemon&&s.daemon66||s.captive877)return false
 if(plan.guardFlag&&(s.flag832||s.faction!=='necrons'))return false
 if(s.team===2||s.bismark776||plan.gravityWell||cargo(s)||plan.noWithdrawal||s.dock717)return false
 if(plan.delayedContacts&&defending)return false
 return !s.fixed&&!s.lockWith&&!s.aaLock&&!s.rescue&&!grips(s).length&&!ambushed(s)
}
