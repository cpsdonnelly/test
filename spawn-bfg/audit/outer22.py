import pathlib,tempfile,subprocess,os,json
src=pathlib.Path('sharpbench.mjs').read_text()
loader=pathlib.Path('audit/loadgame.mjs').read_text().replace("readFileSync('game.js', 'utf8')",'''readFileSync('game.js', 'utf8').replace('const zone = G.ter.zone;','const zone = G.ter.zone;G.checkedZone=zone;').replace('function placeUnit(u, L) {',`function placeUnit(u, L) {
 if(G.scen==='fan30006'&&G.phase==='deploy'&&u.team===DEF()){
 const i=G.blockCol?.get(u);if(i==null||L.spots.some(p=>p.x< -9+i*6||p.x> -3+i*6||p.z>0))throw Error('bad third');G.thirdChecks=(G.thirdChecks||0)+1
 }`)''')
needle="if(!B.done)throw Error('unfinished '+key)"
with tempfile.NamedTemporaryFile(dir='.',suffix='.mjs',mode='w') as lib,tempfile.NamedTemporaryFile(dir='.',suffix='.mjs',mode='w') as tmp:
 lib.write(loader);lib.flush();tmp.write(src.replace('./audit/loadgame.mjs','./'+pathlib.Path(lib.name).name).replace(needle,needle+'''
 if(key!=='warm')console.log('ZONE22 '+JSON.stringify({key,scen,zone:a.G.checkedZone,thirds:a.G.thirdChecks,pieces:a.G.terrain.length,turn:a.G.turn}))'''));tmp.flush()
 for scen,n,tag in [('fan20201 fan30006 fan40202',3,'outer22')]+[(s,1,'forcedOuter22') for s in ['fan20201','fan30006','fan40202']]:
  p=subprocess.run(['node','--experimental-default-type=module',tmp.name,'compare','heur','heur',str(n),tag],env=dict(os.environ,SCENS=scen,WORKERS='1',MODES='std',MATCHES='gothic,incursion'),capture_output=True,text=True)
  rows=[json.loads(x[7:]) for x in p.stdout.splitlines() if x.startswith('ZONE22 ')]
  print(rows,flush=True);assert p.returncode==0 and len(rows)==2*n and all(r.get('zone') in (4,5) and (r['scen']!='fan30006' or r.get('thirds')) for r in rows),p.stderr[-700:]
