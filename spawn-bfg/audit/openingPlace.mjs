import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame('G start586 openingPlace openingBox layout deployAt'.split(' '))
for(const key of ['gauntlet','pelu','alien135','surprise136','mach']){
 a.start586(6,'');const g=a.G,u=g.units[0];g.scen=key;g.auto=false;u.placed=false;for(const s of g.ships)s.off=true;g.terrain=[]
 const done=a.openingPlace([u],[a.openingBox(-3,3,-3,3)],'test');const d=g.dep;assert(d.wait);const l=a.layout(u,[1,1]);assert(l.ok,key);a.deployAt(d,l);await done;assert(u.placed&&g.phase==='shoot');console.log(key)
}
