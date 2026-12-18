// Compile facts from battle logs for the common family clauses. Unknown outcomes stay unresolved.
export function facts667(sheet,units,info={}){
 const tally=(side,fn)=>units.reduce((v,s)=>s.side===side?v+fn(s):v,0)
 const intact=s=>!s.dead&&!s.off&&!s.reserve
 const bonus=side=>({destroyedVP:tally(side,s=>s.dead?s.points:0),enemyBismarkVP:tally(side,s=>s.dead&&s.bismark?s.points:0),satellites:tally(side,s=>+(!!s.satellite&&!!s.dead)),flagshipVP:tally(side,s=>s.flagship?s.awardedVP||0:0)})
 const x={extraA:bonus('d'),extraD:bonus('a')}
 for(const side of ['a','d']){const own=side==='a'?x.extraA:x.extraD
  own.escapedCargoCost=tally(side,s=>s.transport&&s.opposite?s.points:0);own.oppositeCost=tally(side,s=>s.opposite?s.points:0)
  own.cargoHeld=tally(side,s=>+(!!s.transport&&intact(s)));own.exitBonus=tally(side,s=>s.opposite?s.points*(s.crippled?.1:.5):0)
  own.eggVP=tally(side,s=>(s.eggs||0)*(s.carrier?200:100));own.rescued=tally(side,s=>+(!!s.collector&&!!s.charged&&!!s.exit))
  own.remainingInstallations=tally(side,s=>s.installation&&!s.dead?s.points:0)
 }
 if(sheet===40||sheet===41)x.convoy=units.filter(s=>s.side==='d').map(s=>({...s,cost:s.points}))
 if(sheet===184||sheet===196)x.cargo=units.filter(s=>s.transport)
 if(sheet===121)for(const side of ['a','d']){const k=side.toUpperCase();x['lost'+k]=tally(side,s=>s.carrier&&s.dead?s.points:0);x['crippled'+k]=tally(side,s=>s.carrier&&s.crippled&&!s.dead?s.points:0)}
 return {...x,...info,extraA:{...x.extraA,...info.extraA},extraD:{...x.extraD,...info.extraD}}
}
