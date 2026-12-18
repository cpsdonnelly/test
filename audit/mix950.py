from pathlib import Path
s=Path('sharpbench.mjs').read_text()
def rep(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
rep('incursion,corsair banisher,bakka\'',"incursion,corsair banisher,bakka incursion,kabal5 expedition,bakka'")
rep('MATCHES.length!==20','MATCHES.length!==22')
rep('a.SCENS[scen].limit=1000;','')
rep('if(fixed){const f=copy(fixed);',"if(scen==='clash'){if(fixed)return {skip:true};for(const t of [0,1]){lists[t]=copy(a.defaultBuild(t,null,true));own[t]=true}a.G.build={lists};for(const b of lists)if(a.buildWhy(b))throw Error('clash '+a.buildWhy(b))}if(fixed){const f=copy(fixed);")
rep('if(res[i].error)throw Error(res[i].error)',"if(res[i].error)throw Error([jobs[i].match,jobs[i].key,jobs[i].only,res[i].error].join(' '))")
rep("'blind922'","'blindMix950'")
rep('control922/','controlMix950/')
rep('async function gothic(k,weights,ledger){', '''const stepGames=MATCHES.length*25*4, due=k=>k>0&&Math.floor(k*stepGames/20000)>Math.floor((k-1)*stepGames/20000)
  async function gothic(k,weights,ledger){''')
rep('rows.length%10===0','due(rows.length)');rep('rows.length*2000','rows.length*stepGames');rep('games:k*2000','games:k*stepGames');rep('row.trainingGames=2000*','row.trainingGames=stepGames*');rep('(k+1)%10===0','due(k+1)')
rep('const row={k,k0:K0,', '''const counts=Object.fromEntries(SCEN_LIST.map(s=>[s,0]));for(const f of fx)counts[SCEN_LIST[Math.floor(seed('scen/'+f.key)()*SCEN_LIST.length)]]+=4;
      const row={k,k0:K0,counts,''')
rep("if(mode==='pools'){", '''if(mode==='testMix'){
    const w=loadW(process.env.FROM),frozen=JSON.parse(readFileSync('sharp-mix.ndjson.opp','utf8'))
    const jobs=SCEN_LIST.map((only,i)=>({only,key:'probeMix950/'+i,match:MATCHES[i%22],varied:true,minds:['sharp','sharp'],weights:w,opp:frozen}))
    const res=await run(jobs);if(res.length!==30||res.some(r=>r.margin!==0||r.score!==0.5))throw Error('mirror failed '+JSON.stringify(res));console.log('30 scenario pairs: frozen mirror passed')
    const q=jobs.filter((j,i)=>[0,1,20,21].includes(i)).map(j=>({...j,only:'fleet'})),x=await run(q.map(j=>({...j,weights:{move:1,threat:0}}))),y=await run(q.map(j=>({...j,opp:{move:1,threat:0}})))
    if(!x.some(r=>r.margin)||x.some((r,i)=>r.margin!==-y[i].margin||r.score+y[i].score!==1))throw Error('team swap failed '+JSON.stringify({x,y}));console.log('4 weight swaps passed')
  }
  if(mode==='pools'){''')
rep('if(mega){writeFileSync(ledger+\'.blind\'', "if(mega){if(OPP==='mix'&&(fx.length!==2200||rows.length!==1000||!existsSync(ledger+'.opp')))throw Error('incomplete mix holdout');writeFileSync(ledger+'.blind'")
rep('const d=stat(rb.map',"if(!rb.length)throw Error('empty list validation');const d=stat(rb.map")
rep('const row={final:true,i:best.i','const row={final:true,comparisons:rb.length,build:best.build,i:best.i')
Path('trainerMix.mjs').write_text(s)
