/* What the network is told about the mission and each ship's state (learned/features.mjs, version 16). */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import * as F from '../learned/features.mjs'
import {UPGRADES} from '../learned/upgrades.mjs'
const a=await loadGame(['UPS'])
assert.deepEqual(Object.keys(a.UPS).filter(k=>!UPGRADES.includes(k)),[],'append these to learned/upgrades.mjs')
assert.equal(new Set(UPGRADES).size,UPGRADES.length)
const st={fac:'chaos',kind:'cruiser',maxHp:8,speed:20,armor:5,turrets:2,shields:2,weapons:[]}
const ship=(id,team,x,z,more={})=>({id,team,x,z,yaw:0,hp:8,shields:2,pts:200,order:null,crits:[],...more})
const make=(ships,raw,more={})=>({rec:{scen:'domination',fleet:[st,st,st],minds:['sharp','sharp'],ruleset:['b:cur','a:std'],terrain:[],vp:[0,0],result:'',snaps:[]},snap:{turn:3,max:null,vp:[0,0],after:1,g:{first:0},ships,raw,blasts:[],salvos:[],waves:[],mines:[],terrain:[],...more}})
const enc=m=>{const rec={...m.rec,snaps:[m.snap]};return F.encode(rec,0)}
const base=()=>[[ship(0,0,1,1),ship(1,1,-1,-1),ship(2,1,2,2)],[{ld:8},{ld:8},{ld:8}]]
const changes=(edit,more)=>{const [s,r]=base(),b=enc(make(s,r));const [s2,r2]=base();edit(s2,r2);const c=enc(make(s2,r2,more));return {b,c,same:JSON.stringify(b.ents)===JSON.stringify(c.ents)&&JSON.stringify(b.glob)===JSON.stringify(c.glob)}}
for(const row of enc(make(...base())).ents)assert.equal(row.length,F.ENT_N)
/* Each of these must reach the network. */
for(const [name,edit,more] of [
 ['one fire',s=>{s[0].cn={fire:1}}],['bridge smashed',(s,r)=>{r[0].bridge=1}],['Leadership',s=>{s[0].ldn=6}],['Mark of Khorne',s=>{s[0].ups=['khorne']}],
 ['Nightmare Field',s=>{s[0].ups=['nightField']}],['an unlisted upgrade',s=>{s[0].ups=['made-up']}],['Tyranid instinct',(s,r)=>{r[0].instinct='board'}],
 ['order',s=>{s[0].order='lock'}],['commander',s=>{s[0].cmd=1}],['way out',s=>{s[0].way=[.4,.02,0]}],
 ['rerolls',()=>{},{rr:[2,0]}],['verdict',()=>{},{verdict:1}],['progress',()=>{},{prog:.5}],['stake',()=>{},{stake:[[.1,0,0],[0,0,0],[0,0,0],[0,0,0]]}],['turn limit',()=>{},{max:8}],['quiet spell',()=>{},{draw:[.5,0]}],['level score',()=>{},{draw:[0,1]}],
 ['markers',()=>{},{marks:{spots:[[1,1]],points:[2,1]}}]])assert.equal(changes(edit,more).same,false,name+' never reaches the network')
const two=changes(s=>{s[0].cn={fire:2}}).c.ents,one=changes(s=>{s[0].cn={fire:1}}).c.ents;assert.notDeepEqual(one,two,'fires are not counted')
/* A ship that has left is not shown; one in reserve is, and says so. */
assert.equal(changes((s,r)=>{r[2].off=true;r[2].disengaged=true}).c.ents.length,2)
assert.equal(changes((s,r)=>{r[2].off=true}).c.ents.length,3)
assert.equal(F.whereabouts(ship(2,1,2,2),{off:true}),'reserve')
/* Crowded tables lose blast markers only: never a ship, a planet or a marker. */
const crowd=enc(make(...base(),{blasts:Array.from({length:400},(_,i)=>[i/100,0]),marks:{spots:[[3,3]],points:[0,0]}}));assert.equal(crowd.ents.length,F.MAX_ENT);assert(crowd.ents.some(r=>r[0]===6))
console.log('mission facts, damage counts, upgrades, Leadership, rerolls and ships off the table all reach the network')
process.exit(0)
