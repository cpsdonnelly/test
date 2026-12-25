// The Port Maw Blockade, Fanatic Online 28 p.1-2: the strip, the printed result table.
import assert from 'assert/strict'
import {inMawStrip,mawSide,mawStrip,mawTally,mawVerdict,mineCruisers,mawProgress} from '../mawBlockade.js'
const s=mawStrip(11.25);assert.deepEqual([s.x0,s.x1].map(v=>+v.toFixed(3)),[2.25,3.75])
assert(inMawStrip(3,11.25)&&inMawStrip(2.25,11.25)&&!inMawStrip(3.8,11.25)&&!inMawStrip(2.2,11.25))
const v=(mines,left,all=2)=>{const r=mawVerdict({mines,left,all});return (r.side??'-')+r.text[0]+r.text[1]}
assert.deepEqual([v(15,2),v(15,1),v(10,2),v(14,2),v(15,0)],['aMa','aMi','aMi','aMi','-Dr'])
assert.deepEqual([v(9,2),v(14,1),v(0,1),v(14,0),v(0,0)],['dMi','dMi','dMi','dMa','dMa'])
const layer=(x={})=>({minelayer:true,hp:8,maxHp:8,...x}),ships=[layer(),layer({dead:true}),{dead:true}]
assert.deepEqual(mawTally(ships,12),{mines:12,all:2,left:1})
assert.equal(mawTally([layer({off:true,disengaged:true})],0).left,1,'a minelayer that leaves has survived')
assert.equal(mawSide({mines:15,all:2,left:0},0),null);assert.equal(mawSide({mines:15,all:2,left:2},1),1);assert.equal(mawSide({mines:0,all:2,left:2},1),0)
assert.equal(mineCruisers([{cls:'styx'},{cls:'devastation'},{cls:'despoiler'}]).length,2)
assert(mawProgress([layer(),layer()],15)>mawProgress([layer(),layer()],5)&&mawProgress([layer(),layer({hp:2})],5)<mawProgress([layer(),layer()],5))
console.log('maw blockade holds')
