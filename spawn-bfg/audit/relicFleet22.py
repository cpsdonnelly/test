import os,subprocess,tempfile,pathlib,json
src=pathlib.Path('sharpbench.mjs').read_text();needle="if(!B.done)throw Error('unfinished '+key)";assert needle in src
with tempfile.NamedTemporaryFile(dir='.',suffix='.mjs',mode='w') as tmp:
 tmp.write(src.replace(needle,needle+'''
      if(key!=='warm'&& (a.G.scen!=='fan90016'||a.G.relicWrecks?.length!==6))throw Error('wrong deployment')
      if(key!=='warm')console.log('RELIC22 '+JSON.stringify({key,turn:a.G.turn,seen:a.G.relicWrecks.filter(q=>q.seen).length,carrier:a.G.ships.find(q=>q.relic921&&!q.off&&!q.dead)?.team??null,result:a.G.result}))'''));tmp.flush()
 env=dict(os.environ,WORKERS='1',MODES='std',MATCHES='gothic,incursion',SCENS='fan90016');p=subprocess.run(['node','--experimental-default-type=module',tmp.name,'compare','heur','heur','8','relicHunt22'],env=env,capture_output=True,text=True);rows=[json.loads(x[8:]) for x in p.stdout.splitlines() if x.startswith('RELIC22 ')];assert not p.returncode and len(rows)==16,(p.stderr[-700:],p.stdout[-400:]);pathlib.Path('audit/relicFleet22.jsonl').write_text(''.join(json.dumps(x)+'\n' for x in rows))
unique={r['key']:r for r in rows}
assert len(unique)==8 and all(r==unique[r['key']] for r in rows)
for r in unique.values():assert r['result']==('STALEMATE' if r['carrier']==None else 'SEAT%d WINS'%r['carrier'])
print([(r['seen'],r['carrier']) for r in unique.values()])
