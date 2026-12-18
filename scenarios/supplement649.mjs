import {deadline663,pirate663} from './parent662.mjs'
import {landing653} from './landing653.mjs'
// Supplements are rule overlays, not standalone fleet engagements.
export function supplement649(n){
 if(n===36)return {roll:pirate663}
 if(n===64)return {available:deadline663}
 if(n===183)return {landing:landing653}
 if(n===207)return {
 mines:d3=>d3+2,freighters:ships=>Math.floor(ships.reduce((v,s)=>v+(s.carrier||s.q?0:s.armed?.5:1),0)),
 reload:s=>s.ld-(s.carrier?1:0),reveal:(s,hits,chosen)=>s.q&&(chosen||hits>=2),assault:value=>value+1}
 if(n===208){let located=false,attempted=false,renown=0;return {
 initiative:()=>located?0:1,locate(){located=true},claim:(owned,adjacent)=>adjacent.some(x=>owned.includes(x)),
 battle:(imperialAttacks,fame,wonRoll,d6)=>imperialAttacks&&fame>=21&&wonRoll?'choice':d6>=5?'major raid':'raid',
 raidBase(owned,wonInitiative){if(!located||!owned||attempted&&!wonInitiative)return false;attempted=true;return true},aftermath(){return ++renown}}}
 if(n===209){const seen=new Set();return {identify(id,d){if(seen.has(id)||d>45)return false;seen.add(id);return true},escapeVP:(crippled,vp)=>crippled?vp:0,stopLanding:troops=>troops===0}}
 if(n===124)return {cross:ld=>ld-1,craftRemoved:d=>d>=5,chain:(roll,dice)=>roll===6?dice.reduce((v,d)=>v+d,0):0}
 return {}
}
