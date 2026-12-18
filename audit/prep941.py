from pathlib import Path
import sys
src=Path('sharpbench.mjs').read_text()
def sub(a,b):
 global src
 assert src.count(a)==1,a
 src=src.replace(a,b)
# Preserve the scenario's actual shared budget (in particular Cruiser Clash at 740), not the previous test override. Separate test seeds from v922.
sub('a.SCENS[scen].limit=1000;','')
sub('control922/','control941/')
sub("'blind922'","'blind941'")
sub('const B=globalThis.bfgBench={scen,left:1,lists,trials:[0,0]};', '''if(process.env.PREFLIGHT)console.log('fixture',scen,match,...lists.map((b,i)=>[b.list,a.buildPts(b),a.LIMIT_(i),a.buildWhy(b)||'ok'].join('/')))
      const B=globalThis.bfgBench={scen,left:1,lists,trials:[0,0]};''')
sub("if(mode==='pools'){", """if(mode==='smoke941'){
    const weights=JSON.parse(readFileSync('initial941','utf8').split('weights ')[1]);const jobs=SCEN_LIST.map((only,i)=>({match:MATCHES[i%MATCHES.length],key:'pretest941/'+i,only,varied:true,minds:['sharp','heur'],weights}));const x=await run(jobs);console.log('passed',x.length,'scenario pairs')
  }
  if(mode==='pools'){""")
sub("if(res[i].error)throw Error(res[i].error)","if(res[i].error)throw Error([jobs[i].key,jobs[i].only,res[i].error].join(' '))")
sub('const row={k,k0:K0,',"const counts=Object.fromEntries(SCEN_LIST.map(s=>[s,0]));for(const f of fx)counts[SCEN_LIST[Math.floor(seed('scen/'+f.key)()*SCEN_LIST.length)]]+=4;const row={k,k0:K0,counts,")
Path('trainer941.mjs').write_text(src)
# Do not let randomized draws override Clash's fixed three cruisers per side.
sub('if(fixed){const f=copy(fixed);',"if(scen==='clash'){for(const t of [0,1]){lists[t]=copy(a.defaultBuild(t,null,true));own[t]=true}a.G.build={lists};for(const b of lists)if(a.buildWhy(b))throw Error('clash '+a.buildWhy(b))}if(fixed){const f=copy(fixed);")
Path('trainer941.mjs').write_text(src)
