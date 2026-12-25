// A stopped tuning update picks up the pairs it had finished, and never another update's.
import assert from 'assert/strict'
import fs from 'fs'
import os from 'os'
import path from 'path'
import {stepJournal} from '../pilotTune.mjs'
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'step-')),file=path.join(dir,'l.step')
const a=stepJournal(file,'x/0'),r={played:[1,2],score:.5,margin:12.25}
a.side(1).each(3,r);a.side(-1).each(0,r);a.side(1).each(4,{runaway:1})
fs.appendFileSync(file,'{"sign":1,"i":5,"re')
const b=stepJournal(file,'x/0')
assert.equal(b.kept,2);assert.deepEqual(b.side(1).have,{3:r});assert.deepEqual(b.side(-1).have,{0:r})
b.side(1).each(6,r);assert.equal(stepJournal(file,'x/0').kept,3)
assert.equal(stepJournal(file,'x/1').kept,0)
stepJournal(file,'x/1').done();assert(!fs.existsSync(file));fs.rmSync(dir,{recursive:true})
console.log('step journal holds')
