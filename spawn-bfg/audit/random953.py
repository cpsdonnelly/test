from pathlib import Path
s=Path('sharpbench.mjs').read_text()
def rep(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
# Same game-specific scenario safeguards as in 941 and 950. Leave draw, learning and opponent logic alone.
rep('a.SCENS[scen].limit=1000;','')
rep('if(fixed){const f=copy(fixed);',"if(scen==='clash'){if(fixed)return {skip:true};for(const t of [0,1]){lists[t]=copy(a.defaultBuild(t,null,true));own[t]=true}a.G.build={lists};for(const b of lists)if(a.buildWhy(b))throw Error('clash '+a.buildWhy(b))}if(fixed){const f=copy(fixed);")
rep('if(res[i].error)throw Error(res[i].error)',"if(res[i].error)throw Error([jobs[i].match,jobs[i].key,jobs[i].only,res[i].error].join(' '))")
rep("'blind922'","'blindRandom953'")
rep('control922/','controlRandom953/')
rep('const row={k,k0:K0,', '''const counts=Object.fromEntries(SCEN_LIST.map(s=>[s,0]));for(const f of fx)counts[SCEN_LIST[Math.floor(seed('scen/'+f.key)()*SCEN_LIST.length)]]+=4;
      const draws=fx.filter((_,i)=>i%5===0).map(f=>f.match);const row={k,k0:K0,counts,draws,''')
rep("if(mode==='pools'){", """if(mode==='coverage953'){
    const count=Object.fromEntries(PAIRINGS.map(p=>[p.join(','),0]));if(RANDN!==100||PAIRINGS.length!==78||SCEN_LIST.length!==30)throw Error('unexpected schedule')
    for(let step=293;step<1293;step++){
      const draws=drawMatches('tune'+step);for(const match of draws)count[match.split(',').map(id=>LIST_FAC[id]).sort().join(',')]++
    }
    const ns=Object.values(count);if(!Math.min(...ns)||ns.reduce((a,b)=>a+b)!==100000)throw Error('missing pair');console.log('planned draws:',ns.length,Math.min(...ns),Math.max(...ns),'lists:',POOL.length);writeFileSync('schedule953.json',JSON.stringify({count,POOL,LIST_FAC}))
  }
  if(mode==='pools'){""")
rep('if(mega){writeFileSync(ledger+\'.blind\'', "if(mega){if(OPP==='mix'&&(fx.length!==2000||rows.length!==1000||!existsSync(ledger+'.opp')))throw Error('incomplete random holdout');writeFileSync(ledger+'.blind'")
rep('const d=stat(rb.map',"if(!rb.length)throw Error('empty list validation');const d=stat(rb.map")
rep('const row={final:true,i:best.i','const row={final:true,comparisons:rb.length,build:best.build,i:best.i')
Path('trainerRandom.mjs').write_text(s)
