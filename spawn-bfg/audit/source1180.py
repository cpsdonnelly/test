import json,glob
refs={q['key'] for q in json.load(open('audit/coverage968.json')) if q['dep']=='reference'}
s=['# Map dependencies · 17 December · private drafts','', 'These are references, not six missing battle maps. No deployment inferred from sector art.']
for f in sorted(glob.glob('scenarios/data/*.json')):
 q=json.load(open(f));k='fan'+q['code']
 if k in refs:s+=['',k+' · '+q['title']+' · '+str(q.get('mapReference','original page required')),q['notes']]
open('audit/map1180.md','w').write('\n'.join(s)+'\n')
