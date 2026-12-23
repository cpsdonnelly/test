import {loadGame} from './loadgame.mjs'
import {adjustedYaw,turnBearing,launchRule} from '../launchBearing.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame(['newGame','G','musterUnit','deployAt','dropPreview','deployBearingStep','writeMarks','click','layout'])
Object.assign(globalThis,{pointer:{touch:true},marks:new Float32Array(256),tmarks:new Float32Array(352),gpu:{writeBuffer(){}}})
Object.assign(canvas,{width:390,height:699})
for(const n of [1,3]){
 a.newGame();const g=a.G
 Object.assign(g,{sel:-1,phase:'deploy',actor:0,atk:0,scen:'fleet',auto:false,busy:false,ships:[],units:[],fleets:[],turn:1,mode:0,cmd:[null,null],terrain:[],waves:[],salvos:[],mines:[],blasts:[],failed:[false,false]})
 const f={list:'gothic',units:[{name:'Unit',ships:Array.from({length:n},(_,i)=>[n===1?'lunar':'cobra','Ship '+i])}]};g.fleets.push(f);const u=a.musterUnit(f,0,f.units[0]);let placed=0
 const d=g.dep={step:'place',turn:0,pick:u,wait:()=>placed++}
 assert.equal(a.deployBearingStep(u),5);a.click([0,4.6]);const drop=a.dropPreview(d);assert(drop);assert(!u.placed)
 for(let i=0;i<72;i++){
  drop.degrees=turnBearing(drop.degrees,5);a.writeMarks();const yaw=adjustedYaw(drop.base.yaw,drop.degrees)
  assert(Math.abs(marks[22]-yaw)<1e-5);for(let k=0;k<n;k++)assert(Math.abs(marks[226+4*k]-yaw)<1e-5)
 }
 assert.equal(drop.degrees,0);drop.degrees=turnBearing(0,-45);a.click([1,5]);assert.equal(d.bearing.degrees,-45);d.bearing=null;assert(!u.placed);a.click([2,4.5]);assert.equal(d.bearing.degrees,0)
 const done={...d.bearing.base,yaw:adjustedYaw(d.bearing.base.yaw,45)};a.deployAt(d,done);a.deployAt(d,done);assert.equal(placed,1);for(const s of u.ships)assert.equal(s.yaw,done.yaw)
}
for(const k of ['engage','rear','clash'])assert.equal(launchRule(k,true),0)
assert.equal(launchRule('raid',true),90);assert.equal(launchRule('blockade',true),5)
console.log('Deployment: capital and 3 escorts, 72 bearings each, replot/cancel, confirm once, required headings')
const {matchHeading}=await import('../launchBearing.js')
assert.equal(matchHeading('fleet',true,[0,45,-90],2),-90)
assert.equal(matchHeading('raid',true,[-90,45],1),-90)
assert.equal(matchHeading('raid',true,[45],0),0)
assert.equal(matchHeading('engage',false,[45],0),0)
assert.equal(matchHeading('fleet',false,[182],0),0)
