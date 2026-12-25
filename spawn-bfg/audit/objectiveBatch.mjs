import {draftWin,tally} from '../draftTally.js'
import {draftStep,setupDraft,hurtDraft} from '../draftPlay.js'
import {perimeterScore} from '../perimeter.js'
import assert from 'node:assert/strict'
for(const atk of [0,1]){
 const s={name:'a',x:0,z:0,base:.2,team:atk,weapons:[]},d={team:1-atk,x:1,z:1},g={scen:'fan90006',turn:1,ships:[s,d],units:[]};let die=6
 const f=(phase,choice)=>draftStep(g,phase,atk,{atk,choose:()=>choice,alive:s=>!s.dead&&!s.off,ld:()=>10,msg(){},roll:()=>die},s,{pts:[[-1,0],[1,0]]})
 setupDraft(g);s.x=g.perimeter33.x;s.escort=true;await f('move',true);await f('end',true);assert.equal(s.tech33,1);await f('end',false);assert.equal(s.tech33,2);s.edge33=true;assert.equal(perimeterScore(g,atk).points[atk],2);delete g.perimeter33
 g.scen='fan50406';die=3;await f('end',true);assert.equal(draftWin(g,atk),atk);s.dead=true;assert.equal(draftWin(g,atk),null);s.dead=false
 g.scen='fan90169';setupDraft(g,['o 90 60 -']);die=6;await f('move',true);await f('move',true);assert.equal(tally(g,atk)[atk],3);delete g.contacts38
 g.scen='fan90402';setupDraft(g);await f('shoot',true);g.turn++;await f('shoot',false);assert.equal(tally(g,atk)[atk],240)
 g.scen='fan60026';assert.equal(draftWin(g,atk),1-atk);s.enter37=true;s.sane37=1;d.low=true;hurtDraft(g,d,s,1,atk);hurtDraft(g,d,s,1,atk);assert.equal(tally(g,atk)[d.team],20);assert.equal(draftWin(g,atk),atk)
}
console.log('five draft objectives both seats passed')
