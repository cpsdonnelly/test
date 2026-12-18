import {hooks583} from './bbgm583.mjs'
import {ring609} from './ring609.mjs'
import {retrieval610} from './retrieval610.mjs'
import {manifest} from './manifest566.mjs'
import {reserve570} from './edges570.mjs'
import {matchup,subplots575,chanceExit575} from './formations575.mjs'
import {bait604} from './printed608.mjs'
export function library639(r,c){
 switch(r.sheet){
 case 185:case 187:return hooks583(r,c)
 case 186:return {matchup,subplots575,chanceExit575}
 case 188:return {reserve:(roll,allies,foes)=>reserve570(r,roll,allies,foes)}
 case 189:return c.planet
 case 190:return {matchup}
 case 192:return c.landing
 case 193:return {draw:(column,rolls)=>manifest(r.transport,column,rolls)}
 case 195:return {bonus:events=>bait604(r,events)}
 case 202:return ring609(r)
 case 205:return retrieval610(r)
 default:return c.pack||c
 }
}
