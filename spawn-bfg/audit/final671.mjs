import {records626,references659,sector671} from '../scenarios/records626.mjs'
import {bridge666} from '../scenarios/bridge666.mjs'
import {strict as assert} from 'node:assert'
const d=records626();for(const r of d.ids.values()){assert(references659(d,r).length);assert.equal(r.approved,false);assert.equal(r.reviewOnly,true)}
const sector=sector671([{id:'home'},{id:'mine'},{id:'hive'}],[['home','mine'],['mine','hive']],'home','hive');assert.throws(()=>sector.claim('hive'));sector.claim('mine');sector.claim('hive');assert.equal(sector.view().attackable,false);sector.locate('hive');assert.equal(sector.view().attackable,true)
for(const name of ['antioc','elaysion','starblade','corribra','belis','cerberus'])assert(bridge666(name).current().maps.length)
console.log('map links, sector and campaign starts passed')
