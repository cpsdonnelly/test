import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const h=await loadGame(['plan908','capture908'],{simulation:true})
const ship=(team,hp)=>({team,hp,maxHp:team?6:1,cls:team?'dauntless':'cobra',name:'fixture',escort:!team,crowe908:!team,metis908:!!team,pts:50,faction:'imperial',turrets:team?1:2,crit:{},x:0,z:0,base:.16,ups:[],weapons:[]})
const a=ship(0,1),b=ship(0,1),t=ship(1,6)
h.setup({ships:[a,b,t],cmd:[{},{}],blasts:[],scen:'fan90004',turn:1,atk:0,terrain:[]})
const pick=(shots,sh=0)=>h.plan908([a],[],t,[shots],sh,1).length
assert.equal(pick([1]),1)
assert.equal(pick([0,0,0,1],3),1)
assert.equal(pick([0,0,0,1]),0)
assert.equal(h.plan908([a,b],[],t,[[1],[1]],0,1).length,2)
t.hp=1;assert.equal(pick([0,1]),1)
console.log('Crowe: 5 contact choices passed')
