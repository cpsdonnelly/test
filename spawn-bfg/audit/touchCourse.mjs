import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame(['newGame','G','musterUnit','placeUnit','plotPose','writeMarks','turnPath','pathFor','click','mkPath','moveRules'])
a.newGame();const g=a.G
Object.assign(globalThis,{pointer:{touch:true,down:true},marks:new Float32Array(776),tmarks:new Float32Array(352),gpu:{writeBuffer(){}}})
Object.assign(canvas,{width:390,height:699})
Object.assign(g,{sel:0,phase:'move',actor:0,atk:0,scen:'fleet',auto:false,busy:false,arcs:true,ships:[],units:[],fleets:[],turn:1,mode:0,cmd:[null,null],terrain:[],waves:[],salvos:[],mines:[],blasts:[],failed:[false,false]})
for(let team=0;team<2;team++){
 const f={list:team?'incursion':'gothic',units:[{name:'Hull',ships:[[team?'murder':'lunar','Hull'+team]]}]};g.fleets.push(f);const u=a.musterUnit(f,team,f.units[0]);a.placeUnit(u,{div:0,yaw:0,spots:[{s:u.ships[0],x:team?2:0,z:team?-2.5:0}]})
}
const [s,t]=g.ships
const close=(x,y)=>assert(Math.abs(x-y)<1e-5,`${x} != ${y}`)
function match(p){assert(p.valid);for(const [i,k] of ['x','z','yaw'].entries()){close(marks[20+i],p[k]);close(marks[220+i],p[k])}assert(marks[25]>0&&marks[26]>0);assert.equal(s.z,0)}
const points=[[0,-1],[.05,-1.65],[.4,-1.5],[-.4,-1.5]]
for(const xy of points){const pose=a.plotPose(s,xy,false);assert(pose.valid);assert(!a.plotPose(s,xy,true));if(xy[0]===.05)close(pose.x,0);else close(pose.x,xy[0]);close(pose.z,xy[1]);pointer.down=false;assert(!a.plotPose(s,xy,false));a.click(xy);a.writeMarks();match(pose);if(!xy[0])assert.equal(marks[39],2);if(g.head?.sp){g.head.path=a.turnPath(s,g.head.sp,g.head.sp.hi);a.writeMarks();match(g.head.path)}g.plan=g.head=null;pointer.down=true}
pointer.down=false;a.writeMarks();close(marks[21],s.z);assert.notEqual(marks[39],2);assert.notEqual(marks[223],-585)
pointer.touch=false;assert(a.plotPose(s,points[0],false).valid);g.arcs=false;a.writeMarks();assert.equal(marks[23],0)
console.log('Touch course: straight, snap, both turns, heading trim, hull and target ring, camera, release, cancel, mouse and off')
const {panel,trimHeading}=await import('../helm.js')
Object.assign(globalThis,{bfgBoxes:[],deckPress1046:b=>b.text===press})
let press='';s.order='lock';pointer.touch=true
for(const arcs of [true,false])for(const [width,height] of [[390,699],[844,390],[820,1100]]){
 Object.assign(canvas,{width,height});g.arcs=arcs;g.head=g.plan=null;a.click([.23,-1.6]);const H=g.head
 assert(H?.fixedTouch&&H.exact);assert(!g.plan);close(H.path.yaw,s.yaw);close(H.path.z,-1.6)
 trimHeading(H,5,a.turnPath);close(H.path.yaw,s.yaw)
 let confirmed;const hud={},render=()=>panel(g,hud,(b,k,v)=>b[k]=v,'',a.turnPath,()=>confirmed=g.head,true,0,0)
 press='CONFIRM MOVE';render();assert.equal(confirmed,H);press='↶ UNDO COURSE';render();assert(!g.head)
}
console.log('Lock On: six fixed touch courses confirmed and undone')
g.head=g.plan=null;s.yaw=0;s.z=-4;g.arcs=false
const mate={...s,x:0,z:-4.25,moved:true};s.unit.ships.push(mate);g.ships.push(mate)
a.writeMarks();assert.equal(marks[8],0);assert.equal(marks[261],1)
function lit(d){return d>=marks[4]&&d<=marks[5]&&Math.abs(s.z-d)<marks[258]-marks[259]&&(!marks[261]||Math.abs(s.z-d-marks[265])<=marks[260])}
let n=0
for(const moved of [true,false]){
 mate.moved=moved;a.writeMarks();assert.equal(marks[261],+moved)
 for(let i=90;i<=200;i++){
  const d=i/100,p=a.mkPath([[0,s.z],[0,s.z-d]],[0],s)
  assert.equal(lit(d),d>=1&&p.valid,`moved ${moved} at ${d}`)
  if(lit(d))for(const miss of [-.24,0,.24]){const q=a.pathFor(s,miss,s.z-d);assert(q.valid);close(q.yaw,0);close(q.z,s.z-d);n++}
 }
}
console.log('Lock On: 222 distance/formation cases, '+n+' on/off-axis legal taps matched board data')
