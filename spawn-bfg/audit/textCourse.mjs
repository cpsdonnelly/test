import {checkCourse} from '../typedCourse.js'
import {newBearing} from '../helm.js'
import {editor,encode,sail} from '../duelHelm.js'
import assert from 'node:assert/strict'
const s={x:0,z:0,speed:30,turn:45,hp:8,max:8,pivot:10,yaw:0}
const m=editor(s,24,null,null,null),h=newBearing(s,m.r,null,(pts,y)=>({len:pts.slice(1).reduce((l,[x,z],i)=>l+Math.hypot(x-pts[i][0],z-pts[i][1]),0),valid:true,x:pts.at(-1)[0],z:pts.at(-1)[1],yaw:y.at(-1)}))
for(const q of [h,m]){
 for(const bad of [['10','R30','9','L30','6'],['10','46','10','',''],['10','','','',''],['11','30','10','30','10'],['-5','','','','20'],['10','R','10','','']])assert(checkCourse(q,bad))
 assert.equal(checkCourse(q,['10','L30','10','R45','5.5']),'')
}
const actual=sail(s,encode(m),24);for(const k of ['x','z','yaw'])assert(Math.abs(h.path[k]-actual[k])<1e-6)
assert(checkCourse(editor(s,16,null,null,null),['20','L5','','','']))
console.log('Both helms: two pivots, distance, heading and invalid entries passed')
import {solarEditor,solarPath} from '../sailCourse.js'
const boat={...s,spd:[10,15,20],sun:{x:0,z:-1},pivot:0,turn:90}
let row
for(const [k,values] of [['10','0'],['20','L90'],['0','R45']].entries()){
 const q=editor(boat,24,null,null,null);q.legIndex=k;solarEditor(q,row);if(k===0)assert(checkCourse(q,['11','0','','','']));assert.equal(checkCourse(q,[...values,'','','']),'');row=q.nextSolar
}
const pose=sail(boat,row,24);assert(Math.abs(pose.x+2)<1e-6&&Math.abs(pose.z+1)<1e-6&&Math.abs(pose.yaw-Math.PI/4)<1e-6);console.log('solar caps, both legs and final heading passed')
import {rollThrust} from '../fleetThrust.js'
for(const [ship,n] of [[{faction:'necrons'},1],[boat,5],[{faction:'orks'},3],[{cls:'dauntless'},5],[{},4]])assert.equal(rollThrust(ship,[ship],()=>3,()=>false,false,false).length,n)
console.log('shared thrust dice passed')
import {drivePlan,drivePath} from '../sailCourse.js'
const drive=editor(s,40,null,null,null);drivePlan(drive);assert.equal(checkCourse(drive,['L45','R30','R45','L20','']),'');assert.equal(drivePath(s,drive.drive,10).drivePoints.length,2);assert(Math.abs(drivePath(s,drive.drive,10).yaw-Math.PI/12)<1e-6);assert(checkCourse(drive,['R50','','','','']));console.log('drive mark cut-off and end pivot passed')
