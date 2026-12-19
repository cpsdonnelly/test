// Reproduction adapter for this one immutable, pre-episode-telemetry control.
// No changes to the battle engine. Newer builds must report their own episode.
import {createHash} from 'node:crypto'
import {createReadStream} from 'node:fs'
import {createInterface} from 'node:readline'
export const frozenGame='115a2b95bac92bfe9f511ef69a772ee8a1797ff952bf4344f7f5d13f20ada21a'
const prefix='d94ccec8b3174a7a67d4ab9ddc707492695575248ea5b9432bbec62d453f0e0b'
export function episode(epoch,game,draw,b,g){
 if(b.playedScenario!=null)return b.playedScenario
 if(epoch!==208||game!==frozenGame)return draw
 if(draw==='fan10211'&&g.frame1050===draw)return 'fan70506'
 if(draw==='fan10216'&&g.frame1050===draw)return 'fan80111'
 if(draw==='fan50021'&&g.raid1060?.key)return g.raid1060.key
 if(draw==='fan50501'&&g.hunt1067&&['assault','purge','clashline','raid','blockade','convoy','rear','navigate','docks'].includes(g.scen))return g.scen
 return draw
}
export async function reference(file){
 const h=createHash('sha256');let steps=0
 for await(const line of createInterface({input:createReadStream(file),crlfDelay:Infinity})){
  h.update(line+'\n');const r=JSON.parse(line)
  if(r.k!==steps||r.k0!==0||r.games!==2000||r.gamesTotal!==(steps+1)*2000||r.winWeight!==3||r.scenarios.length!==209||Object.keys(r.weights).length!==15348)throw Error('unexpected reference step '+steps)
  if(++steps===55)break
 }
 if(steps!==55||h.digest('hex')!==prefix)throw Error('reference is not the frozen first 110,000 games')
 return prefix
}
export function matchedConfig(c,epoch=208){
 if(!c||c.epoch!==epoch||(epoch===208?c.code!==frozenGame:epoch!==210||!c.code||c.code===frozenGame)||c.opponent!=='mix'||c.match?.join()!=='random:100'||c.modes?.join()!=='std'||c.varied!=='1'||c.win!==3||c.limit||c.limits||c.cap||c.runtime!=='24.14.0'||c.scenarios?.length!==209)throw Error('not the 110k reference setup')
}
