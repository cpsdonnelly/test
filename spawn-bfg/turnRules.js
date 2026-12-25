import {orbitInstallation} from './rules.js'

/* A ship on the table can bring its own reinforcement procedure into another
   mission. Resolve these facts afresh, not when the first fleet is selected. */
const arrivals={
 return:{def:'return',defOnly:true},lanes:{},wave:{both:'wave'},flank:{both:'flank'},
 alert:{def:'alert'},wing:{def:'wing'},orkWave:{atk:'orkWave'},timelost:{atk:'timelost'},trap:{optional:true}
}
export function entryPlan(g,team,atk,mission,sheet,patrol){
 const defending=team!==atk
 const kind=patrol?'alert':sheet.entry??mission.entry
 const rule=arrivals[kind]
 const orbital=!mission.stationTrap&&!!(mission.shipyards||mission.station||g.ships.some(orbitInstallation))
 const optional=!!rule?.optional
 const early=!!(g.iy||g.contacts71||g.pk||(rule&&!optional&&kind!=='lanes'&&(!rule.defOnly||defending)))
 /* An exclusive channel consumes the whole turn slot, even when its other
    side has no event. Ordinary side-only channels fall through to contacts. */
 let action=rule?.both
 if(!action){
  if(kind==='return'||kind==='lanes')action=defending?rule.def:undefined
  else if(g.iy&&defending)action='gate'
  else if(defending&&rule?.def)action=rule.def
  else if(g.pk&&!defending)action='killer'
  else if(!defending&&rule?.atk)action=rule.atk
  else if(g.contacts71)action='contact'
  else if(orbital)action='orbital'
  else if(optional)action='trap'
 }
 return {action,early,optional,orbital:orbital&&defending}
}

/* These jobs run before common damage control. Node feeding follows drift,
   never the other way around. Post-clearance jobs see rearmed weapons. */
export function beforeService(sheet,defending){
 if(!sheet.settlement)return []
 return sheet.feedNode&&defending?[sheet.settlement,'feed']:[sheet.settlement]
}
export function afterClearance(sheet,claim){
 if(claim?.kind==='codes')return 'research'
 if(claim?.kind==='base')return 'sweep'
 if(sheet.orbitWatch)return 'orbit'
}
