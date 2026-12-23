export function tally(g,atk){
 const v=[0,0],k=g.scen
 for(const s of g.ships){if(s.team>1||s.fixed)continue
 if(k==='fan50406'&&!s.dead)v[s.team]+=s.eggs35||0
 if(k==='fan60026'){
 if(s.team===atk){if(s.enter37)v[atk]+=20+20*(s.sane37||0);else v[1-atk]+=20}
 else v[s.team]+=20*(s.hits37||0)
 }
 }
 if(k==='fan90169')return g.points38||v
 if(k==='fan90402')for(const q of g.pods49||[])if(!q.dead)v[q.team]+=q.value
 return v
}
/* Tokens on lost ships are gone. A fleet left alone on the table takes whatever nobody picked up. */
export function lootValue(g,team){
 const here=t=>g.ships.some(s=>s.team===t&&!s.dead&&!s.off&&!s.disengaged)
 return (g.loot||[]).reduce((v,q)=>v+(q.owner?q.owner.team===team&&!q.owner.dead:here(team)&&!here(1-team))*q.value,0)
}
export function draftWin(g,atk){const [a,b]=tally(g,atk);return a===b?null:a>b?0:1}
export function passed(g){const s=g.ships[0];return g.turn>=6&&g.drillKills>0&&s&&!s.dead&&!s.off&&s.hp===s.maxHp}
export const holding921=g=>g.ships.find(s=>s.relic921&&!s.dead&&!s.off&&!s.disengaged&&s.hp>0)
