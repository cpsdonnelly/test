// Trainer data, never read by the game.
import {readFileSync} from 'node:fs'
/* Missions the AI plays for something besides sinking ships: a place, an action, or a ship that must get away or be
   stopped. Read from a first turn of every released mission on 23 Dec (a named aim, or the victory rules paying for an
   escape or for progress). Add a mission here when it is released with a goal of that kind. */
export const GOAL_SCENS=new Set(`iyanden daemon131 blockade chance assault navigate domination convoy rescue strike docks breaker
mach pelu hidden gauntlet fan10021 fan10025 fan10029 fan10061 fan10073 fan10085 fan10102 fan10103
fan10141 fan10146 fan10151 fan10171 fan10241 fan10506 fan10511 fan20101 fan30002 fan30003 fan30006 fan30011 fan30016
fan30026 fan30501 fan30103 fan30104 fan30201 fan30202 fan40002 fan40003 fan40005 fan40006 fan40007 fan40008 fan40111
fan40126 fan80211 fan60101 fan80126 fan40201 fan40202 fan40206 fan50051 fan50116 fan50506 fan60002 fan60003 fan60005 fan60011 fan60016 fan60202 fan60203 fan60211 fan60216
fan60501 fan60502 fan60503 fan70011 fan70016 fan70103 fan70126 fan70501 fan70506 fan80106 fan80111 fan80506 fan80511
fan80521 fan80526 fan90004 fan90026 fan90036 fan90041 fan90046 fan90051 fan90056 fan90061 fan90101 fan90104
fan90105 fan90113 fan90121 fan90125 fan90141 fan90145 fan50111 fan70121 fan80201 fan90153 fan90181 fan90185 fan90401`.split(/\s+/))
/* The weights the live Hard AI flies: the tuned set saved in game.js. Anything it lacks keeps the default. */
export function liveHard(){
 const text=readFileSync(new URL('../game.js',import.meta.url),'utf8').match(/const checkpoint193=JSON\.parse\((".*?[^\\]")\)/)?.[1]
 if(!text)throw Error('live Hard weights not found in game.js')
 return JSON.parse(JSON.parse(text))
}
