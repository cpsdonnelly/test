// Who Goes There?, Warp Rift 14 pp.29-30, and Fannon's Patrol, Warp Rift 21 p.24: scans, waking, rolled escorts, both results.
import assert from 'node:assert/strict'
import {asleep,cornerWorld,forceSize,heapFate,lairBox,nearestLair,patrol,reached,rollForce,scan,springs,whoGoes} from '../rockLairs.js'
import {sheetStop} from '../sheetGoals.js'
import {limitIssue,fleetLimits} from '../fleetLimits.js'
const lairs=[{at:0},{at:2}],ship={}
assert.equal(scan(ship,5,0,lairs),null);const one=scan(ship,6,1,lairs);assert.deepEqual(one,{pings:1,at:2})
Object.assign(ship,{pings:1,pingAt:2});assert.deepEqual(scan(ship,6,0,lairs),{pings:2,at:2},'the second six confirms the same cluster')
ship.pings=2;assert.equal(scan(ship,6,0,lairs),null)
// 60cm from the rear clusters, or inside the small planet's gravity well
for(const c of whoGoes.clusters)assert(c.x-c.a-whoGoes.wake>=5.5)
const world={...whoGoes.small,r:.5,well:1};assert(!reached([{x:-3,z:3}],world));assert(reached([{x:-1,z:3}],world));assert(reached([{x:-2.4,z:-.7}],world))
let i=0;const dice=[1,3,6],rows=rollForce(['savage','brute','grunt'],()=>dice[i++]);assert.deepEqual(rows.map(r=>r.n),[0,3,0]);assert.equal(forceSize(rows),3)
assert.deepEqual(cornerWorld(2,9,6),{x:-6.5,z:-3.5});for(const f of patrol.fields)assert.equal(lairBox(f).z1,6)
assert(springs(patrol.fields[0],[{x:-4,z:2}],1));assert(!springs(patrol.fields[0],[{x:-9,z:-5}],1));assert(springs(patrol.fields[0],[],patrol.patience))
const g=[{field:patrol.fields[0],done:true},{field:patrol.fields[2]}];assert.equal(asleep(g).length,1);assert.equal(nearestLair(g,{x:-9,z:5}),patrol.fields[2])
assert.equal(heapFate([{heap:true}]),'intact');assert.equal(heapFate([{heap:true,dead:true}]),'destroyed')
const api={alive:s=>!s.dead&&!s.off,reserves:()=>[],crippled:()=>false},stop=(kind,ships,lairs)=>sheetStop({goal:{stop:kind},table:[180,120]},{ships,lairs},0,api)
const imp={team:0},ork={team:1}
assert(!stop('patrol',[imp],[{}]),'hidden pirates keep the battle going');assert(stop('patrol',[imp],[{done:true}]));assert(!stop('patrol',[imp,ork],[{done:true}]));assert(stop('patrol',[ork],[{}]))
assert(!stop('heap',[imp,{team:1,heap:true}]));assert(stop('heap',[imp,ork,{team:1,heap:true,dead:true}]))
assert.equal(fleetLimits.fan70102.d+610,1000,'the Hulk comes out of the 1,000 points');assert.equal(typeof limitIssue,'function')
console.log('Hidden-group missions hold')
