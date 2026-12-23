import {loadGame} from './loadgame.mjs'
import {heldTrial} from '../learned/features.mjs'
import {fan678} from '../fan678.js'
import {sheetResult} from '../sheetGoals.js'
import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
const h=await loadGame(['G','newGame','finish','vp','ATK','DEF','winName'],{simulation:true})
const forced=new Set(['fan50406','fan60026','fan90006','fan90021','fan90169','fan90402'])
let report=['# Settlement checks · 20 Dec 2026','Each row: synthetic end positions, zero objective interactions, attacker in each seat. A cruiser on each side, one destroyed, neither destroyed or both destroyed. No playthrough, no terrain or objective objects. A fallback proves only the default scoring path. See printTrials.md for sources.','Scenario | Sheet overrides / 8 | Final verdict matched active points / completed | Source review','---|---|---|---']
let count=0
for(const [k,{fan:f}] of Object.entries(fan678))if(heldTrial(k)){
 let overrides=0,match=0,completed=0
 for(const atk of [0,1])for(const mask of [0,1,2,3]){
 const ships=[0,1].map(team=>{const dead=!!(mask&(1<<team));return {team,cls:'lunar',name:'probe',dead,hp:dead?0:8,maxHp:8,pts:180,weapons:[],escort:false,off:false,disengaged:false}})
 const units=ships.map(s=>{const u={team:s.team,ships:[s],pts:180,escort:false};s.unit=u;return u})
 const g={scen:k,phase:'end',turn:6,ships,units,atk,auto:true,cmd:[{},{}],lists:['gothic','incursion'],list:'gothic',foe:'incursion',blasts:[],terrain:[],waves:[],log:[],pings1152:[],practice385:true}
 h.setup(g);assert.equal(h.ATK(),atk)
 const diff=h.vp(0)-h.vp(1)
 if(k==='fan90006')assert.deepEqual([h.vp(0),h.vp(1)],[mask&2?2:0,mask&1?2:0])
 if(sheetResult(f,g,atk,diff,null,{alive:s=>!s.dead})!==undefined)overrides++
 h.finish(false)
 if(!g.result)throw Error('no result '+k)
 const want=diff===0?'STALEMATE':h.winName(diff>0?0:1)+' WINS'
 if(g.result===want)match++
 assert.notEqual(h.winName(0),h.winName(1))
 assert.equal(g.result,k==='fan80102'?h.winName(1)+' WINS':k==='fan90021'||['fan50406','fan90169','fan90402'].includes(k)?'STALEMATE':k==='fan60026'?h.winName(1-atk)+' WINS':want,k)
 completed++
 }
 count++;report.push(`${k} ${f.name} | ${overrides} | ${match}/${completed} | ${k==='fan90006'?'Loss points only, no hulk in fixture':k==='fan90021'?'Possession, unclaimed draw':forced.has(k)?'Draft objective verdict':k==='fan80102'?'Solo drill, duel invalid':'Check setup or extra scoring separately'}`)
}
assert.equal(count,16);console.log(report.join('\n'));writeFileSync('audit/draftVerdicts.md',report.join('\n')+'\n')
