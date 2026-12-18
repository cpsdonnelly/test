import json,sys,pathlib
p=pathlib.Path(sys.argv[1]);sets=[];report=[]
for name in ['normal','sharp','search']:
 lines=(p/(name+'.log')).read_text().splitlines(); games=[json.loads(l[5:]) for l in lines if l.startswith('GAME ')]; ids={(r['key'],r['side'],r['scen']) for r in games};assert len(games)==len(ids)==40,(name,len(ids));assert {s for k,s,v in ids}=={0,1};assert all((k,1-s,v) in ids for k,s,v in ids);sets.append(ids);report.append(lines[-1]);(p/(name+'.json')).write_text(json.dumps(sorted(games,key=lambda r:(r['key'],r['side']))))
assert sets[0]==sets[1]==sets[2];print(*report,sep='\n');pathlib.Path('audit/results1333.md').write_text('Epoch 197 · core1332 · 20 identical fixture keys/scenarios × both seats. Search 8,4,3,1. Exploratory, no training or promotion.\n\n'+'\n\n'.join(report)+'\n\n'+(p/'search.json').read_text())
