/* Domination as printed (XR pp.125-126): it ends when a fleet is gone or at ten points, and the higher score wins. */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {loadGame} from './loadgame.mjs'
import {beaconRules} from '../rules.js'
import {evenCount} from '../stalemate.js'
import {currentRules} from '../learned/rules-epoch.mjs'
const a=await (globalThis.bfgBench={},loadGame(['G','newGame','over'],{simulation:true}))
const ship=(team,more={})=>({team,cls:'lunar',name:'S'+team,x:team?3:-3,z:0,yaw:0,base:.2,hp:8,maxHp:8,ld:8,pts:180,shields:2,weapons:[],crit:{},ups:[],...more})
const gone={hp:0,dead:true,gone:true},left={disengaged:true,off:true,escaped:true}
function end(points,mine,theirs){
 globalThis.bfgBench={done:null,scen:'domination',seatLabels:['S0','S1']};a.newGame();const g=a.G,ships=[ship(0,mine),ship(1,theirs)]
 for(const s of ships)s.unit={team:s.team,ships:[s]}
 Object.assign(g,{scen:'domination',atk:0,auto:false,turn:4,phase:'shoot',ships,units:ships.map(s=>s.unit),terrain:[],relay67:{n:1,spots:[],points,last:[],zones:[]}})
 return a.over()?g.result:'on'
}
assert.equal(end([2,7],{},gone),'DEFEAT','the enemy fleet is destroyed, but it led on points')
assert.equal(end([2,7],{},left),'DEFEAT','or has disengaged');assert.equal(end([7,2],gone,{}),'VICTORY')
assert.equal(end([5,4],{},gone),'STALEMATE','close scores draw (owner)')
assert.equal(end([2,10],{},{}),'DEFEAT');assert.equal(end([2,7],{},{}),'on')
const src=fs.readFileSync(new URL('../online.js',import.meta.url),'utf8'),at=src.indexOf('function verdict1003'),body=src.slice(at,src.indexOf('\nfunction ',at+1))
const verdict=new Function('evenCount','beaconRules',body+'\nreturn verdict1003')(evenCount,beaconRules)
const duel=(score,side)=>{const B={beacons1278:[],score,side,ships:[{team:0,hp:5},{team:1,hp:0}]};verdict(B);return B.end}
assert.equal(duel([2,7],0),'Defeat');assert.equal(duel([2,7],1),'Victory');assert.equal(duel([6,7],0),'Draw')
const saved=(rules,vp,scen='domination')=>currentRules({rules,scen,vp,fleet:[],snaps:[]})
assert(saved(260,[2,7])&&saved(261,[2,10])&&saved(261,[2,7],'fleet')&&!saved(261,[2,7]))
console.log('Domination ends as printed at the table and online; saves from the brief other rule are refused')
