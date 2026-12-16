import json,sys,os,re
r=json.load(open(sys.argv[1]));q=json.load(open('audit/missionQueue984.json'));o=['# Distances for review, not player rules',f"{sum(bool(t['flags']) for t in r)} of {len(r)} grid sketches have unstated distances. Only explicit text establishes a measurement. A numeric match alone is not proof of a specific offset.",'']
for t in r:
 if not t['flags']:continue
 row=next(j for j in q if j['id']==t['id']);o.extend(['### '+str(t['sheet'])+' · ['+t['title']+']('+row['url']+')','Illustration only: '+', '.join(t['flags']),''])
open('atlas/illustrations529.md','w').write('\n'.join(o))
