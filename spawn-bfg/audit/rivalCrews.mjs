import {loadGame} from './loadgame.mjs'
import {enlistOpponent,dressOpponent,opponentLosses} from '../warRegister.js'
import assert from 'node:assert/strict'
const a=await loadGame(['warAPI','newGame','fleetOf','applyUps']);a.newGame()
const api={...a.warAPI(),docks23:()=>0,d6:()=>6}
const R={turn:0,hulls:{a:{ld:7,damage:0,gen:0},b:{ld:8,damage:1,gen:0}}},book={order:{},opponents:{incursion:R}}
const F=a.fleetOf({list:'incursion',team:1,bookOfficer:true,cmd:false,units:[{ships:['murder'],ids27:['b']},{ships:['murder'],ids27:['a']}]})
function launch(i){
 const s={name:'Ship',faction:'chaos',cls:'murder',weapons:[],team:1,unit:{ships:[],placed:true},hp:8,maxHp:8}
 enlistOpponent(book,s,F,F.units[i]);a.applyUps(s,[]);dressOpponent(book,F.list,[s]);return s
}
const b=launch(0),low=launch(1);assert.equal(b.hp,7);assert.equal(low.hp,8)
const settle=(...ships)=>opponentLosses(book,F.list,ships,api)
settle(b,low);assert.equal(R.hulls.a.ld,8);assert.deepEqual(R.hulls.b.earned,['elite'])
const c=launch(0);assert(c.ups.includes('elite'));c.hp=4;settle(c);assert.equal(R.hulls.b.ld,7);assert(launch(0).ups.includes('elite'))
c.hp=0;settle(c);assert.equal(launch(0).ld,6);assert(!launch(0).ups.includes('elite'));assert.equal(launch(0).hp,8)
book.order.cadia=true;assert(!launch(0).enemyRegister)
console.log('Rival identical cruisers: identity, skills, damage, replacement and loan exclusions passed')
