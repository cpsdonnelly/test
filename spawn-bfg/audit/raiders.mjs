/* Raiders (Magazine 1 p.28-29) and Hunter, Prey (Warp Storm p.95): counters, limits and the docked force. */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {behindLead,dockSpot,facing,guardAllowed,guardChoice,guardPlaces,inOrbit,openSpot} from '../raiders.js'
import {limitIssue,sideLimits} from '../fleetLimits.js'
import {releasedSheet} from '../publicSheets.js'
import {fan678} from '../fan678.js'

const field={HW:9,HD:6,bodies:[{x:-4,z:2.3,r:.7},{x:4,z:2.3,r:.7}]}
assert(!openSpot({x:0,z:-1.6},field),'within 45 cm of the sunward edge')
assert(openSpot({x:0,z:-1.5},field));assert(!openSpot({x:4,z:2},field),'on a planet')
const laid=[]
while(guardPlaces(laid,field).length)laid.push(guardChoice(laid,field))
assert(laid.length>=8);for(const [i,a] of laid.entries())for(const b of laid.slice(i+1))assert(Math.hypot(a.x-b.x,a.z-b.z)>=3)
assert(!guardAllowed({x:laid[0].x+.5,z:laid[0].z},laid.slice(0,2),field));assert(guardAllowed({...laid[0]},laid,field),'a full table doubles up')
const lead={x:0,z:0},foe={x:0,z:-3},allowed=behindLead(lead,[foe]);assert(allowed(0,.4)&&!allowed(0,-.4))
assert.equal(Math.abs(facing(lead,[foe])),0);for(let i=0;i<4;i++){const p=dockSpot({x:4,z:2.3},i);assert(inOrbit({x:p.x*.999+.004,z:p.z*.999+.0023},{x:4,z:2.3}))}

const kind=c=>({sword:'esc',lunar:'cr',ret:'bb'})[c],price=(b,u,c)=>({sword:35,lunar:180,ret:345})[c]
const say=(side,units)=>limitIssue(sideLimits('fan50026',side),{units:units.map(ships=>({ships}))},{kindOf:kind,facOf:()=>'imperial',price,total:b=>b.units.flatMap(u=>u.ships).reduce((n,c)=>n+price(0,0,c),0)})
assert.match(say(true,[['lunar'],['sword']]),/50% on escorts/);assert.match(say(false,[['ret'],['sword']]),/no battleships/)
assert.match(say(false,[Array(6).fill('sword')]),/split in two/);assert.equal(say(false,[Array(3).fill('sword'),Array(3).fill('sword')]),'')

const a=await loadGame(['G','newGame','preyTurn','preyShots','preyBonus','canOrder','isAI'])
for(const key of ['fan50026','fan70106']){assert(releasedSheet(key,fan678[key].fan));assert.equal(fan678[key].atkFirst,true)}
a.newGame();const g=a.G,sail=(team,cls,x,z)=>({team,cls,x,z,yaw:0,base:.16,hp:1,maxHp:1,ld:7,escort:true,weapons:[],crit:{},ups:[],shields:1})
const hunter=sail(0,'sword',4,1.2),docked=sail(1,'infidel',0,0);docked.off=true;docked.name='Infidel'
const u={team:1,name:'Raiders',ships:[docked],placed:true};docked.unit=u;hunter.unit={team:0,ships:[hunter]}
Object.assign(g,{scen:'fan50026',atk:0,auto:true,turn:3,phase:'move',ships:[hunter,docked],units:[hunter.unit,u],terrain:[],prey:{x:4,z:2.3,contacts:[],docks:[u],known:false}})
await a.preyShots()
assert(g.prey.known&&docked.inDock&&!docked.off&&docked.moved,'a hunter in orbit finds the docked ship');assert(!a.canOrder(docked))
for(let t=4;docked.inDock&&t<200;t++){g.turn=t;await a.preyTurn(1)}
assert(!docked.inDock&&!docked.moved&&docked.preyLeft===g.turn,'the test lets it go, without orders that turn');assert(!a.canOrder(docked))
/* turn 1: docked ships are off the table, not lost */
const calm=sail(1,'infidel',0,0),v={team:1,name:'Second',ships:[calm],placed:true};calm.off=true;calm.unit=v
Object.assign(g,{turn:1,ships:[hunter,calm],units:[hunter.unit,v],prey:{x:4,z:2.3,contacts:[],docks:[v],known:false}})
await a.preyTurn(1)
assert(g.prey.docks.includes(v)||!calm.off,'a docked raider is still in play after turn 1')
calm.dead=true;g.turn=2;g.prey.docks=[v];await a.preyTurn(1);assert(!g.prey.docks.includes(v),'a destroyed one leaves the dock list')
console.log('Raider counters, fleet limits and docked ships passed')
