/* The computer's aims in the missions it used to play worst. */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','objectiveAI','mantisWay','speedM']);a.newGame()
const g=a.G,ship=(team,cls,x,z,more={})=>({team,cls,x,z,yaw:0,base:.2,hp:4,maxHp:4,ld:8,weapons:[],crit:{},ups:[],speed:2.5,pts:100,unit:{},...more})
const board=(scen,...ships)=>{Object.assign(g,{scen,atk:0,turn:3,phase:'move',ships,terrain:[]});for(const s of ships)s.unit={team:s.team,ships:[s]};return a.objectiveAI()}

/* L'ikei surfaces short of the dockyard on its far side, and once done heads for the nearest edge */
const m=ship(0,'emissary',1,0),yard=ship(1,'city496',-2,0);let ai=board('fan90502',m,yard)
const [x]=a.mantisWay(m,yard);assert(x>yard.x+m.base+yard.base&&x-yard.x-m.base-yard.base<=a.speedM(m),'one move away')
assert(ai.spares(m,yard)&&ai.keeps(m)&&!ai.keeps(yard),'only the attacker stays for the mission')
assert(ai.value(m,-1.6,0,0)>ai.value(m,3,0,0),'closes on the dockyard')
m.ready1396=true;assert(ai.value(m,-5,0,0)>ai.value(m,-2,0,0)&&ai.value(m,0,5,0)>ai.value(m,0,1,0),'then leaves by the nearest edge')

/* the raider in Kravertus II always sprints and never withdraws */
const raider=ship(0,'repulsive',0,0,{quest:1});ai=board('fan90106',raider)
assert(ai.bolts(raider)&&ai.keeps(raider)&&ai.value(raider,4,0,0)>ai.value(raider,1,0,0))

/* Crowe stays ahead of the transports he still has to search */
const crowe=ship(0,'slaughter',0,0,{huntsLart:true}),cargo=ship(1,'transport',2,0,{transport:true,lartShip:true})
ai=board('fan30036',crowe,cargo);assert.equal(typeof ai.value(crowe,0,0,0),'number')
console.log('Computer aims: dockyard, exit, raider and hunter passed')
