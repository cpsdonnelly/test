import {panel} from '../helm.js'
import assert from 'node:assert/strict'
Object.assign(globalThis,{canvas:{width:390,height:699},spawn:t=>t,bfgBoxes:[],deckPress1046:b=>b.text==='↶ UNDO COURSE'})
for(const step43 of [false,true]){const s={x:3,z:1,yaw:.1},u={s:{}},g={phase:'move',head:{s,h:0,path:{len:1,yaw:.1},sp:{lo:0,hi:0,step43}},undo:u};panel(g,{},(b,k,v)=>b[k]=v,'',()=>{},()=>assert.fail(),true,0,0);assert.equal(g.head,null);assert.equal(g.undo,u);assert.equal(s.x,3)}console.log('both helm undos passed')
