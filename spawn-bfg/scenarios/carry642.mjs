import {schedule658} from './schedule658.mjs'
// Link explicit reserve and campaign instructions to the same rehearsal as the base battle.
export function carry642(r){
 const trigger={171:{turn:4,unit:'corsair',edge:'sunward short'},174:{turn:5,unit:'patrol',edge:'opposite orbital city'},147:{turn:2,unit:'kraken',edge:'tyranid left'},184:{turn:2,unit:'rearguard',edge:'left'}}[r.sheet]
 return {due:(turn,side)=>schedule658(r.sheet,turn,side),reserveRule:trigger,arrival(unit,turn){return trigger&&unit===trigger.unit&&turn===trigger.turn?trigger.edge:null}}
}
