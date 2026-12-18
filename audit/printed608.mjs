import fs from 'node:fs'
import assert from 'node:assert/strict'
import {printed608} from '../scenarios/printed608.mjs'
import {compile} from '../scenarios/parts531.mjs'
import {review583} from '../scenarios/trial559.mjs'
let n=0;for(const f of fs.readdirSync('scenarios/data')){const s=JSON.parse(fs.readFileSync('scenarios/data/'+f));if(!s.rulings)continue;const r=printed608(s),c=compile(r);assert.throws(()=>printed608(r));n++;if(r.sheet===185){assert(c.deployed('d',20,60)&&!c.deployed('d',20,61)&&c.deployed('a',20,105));assert.equal(c.score({units:[{side:'a',exit:'top',points:200}]}).a,100)}if(r.sheet===187){const h=review583(r);for(let i=1;i<=6;i++)for(let y=0;y<=120;y++){if(y<45||y>75)assert.throws(()=>h.entry(i,y));else assert.equal(h.entry(i,y).y,y)}assert.deepEqual([r.contactsRule.margin,r.contactsRule.spacing,r.contactsRule.trigger],[30,30,30])}if(r.sheet===193)assert(c.deployed('d',30,30)&&!c.deployed('d',29,30));if(r.sheet===188)assert.deepEqual(r.equalLimit(750),{a:750,d:750});console.log(r.sheet,r.map[0])}assert.equal(n,5)
import {bait604} from '../scenarios/printed608.mjs'
import {pursuit570} from '../scenarios/edges570.mjs'
const bait=printed608(JSON.parse(fs.readFileSync('scenarios/data/20201-tv-bbgm-the-bait.json'))),event={kind:'reinforcement',id:'one',points:200};assert.equal(bait604(bait,[event,{id:'one',kind:'destroy'},event]),50);assert.equal(pursuit570(bait,'left',2).reach,30)
