import json,re
q=json.load(open('audit/missionQueue984.json'));m=json.load(open('audit/blueprintMaps991.json'))['sheets'];r=json.load(open('audit/mapPairs993.json'));out=['# Diagram cross-check · 15 Dec','Entries linked by ID. Review leads only; source scans and later corrected plates take priority. Numerical differences can be ship movement rather than geometry. No inferred dimensions.'];f=0
for j,i in enumerate(q,1):
 k=i['id'];s=m[k];assert k==r[str(j)]['id'];sec=i['sections'];txt=' '.join(str(v) for key,v in sec.items() if re.search('setup|set-up|special|victory|deploy|battlezone',key,re.I));draw=str(s.get('drawing'))+' '+str(s.get('review'));cm=lambda x:set(re.findall(r'(?<!\d)(\d+)\s*cm',x,re.I));gap=cm(txt)-cm(draw);f+=bool(gap);out+=[f"### {j} · [{i['title']}]({i['url']})",'Source distances not labelled in base drawing or note: '+(', '.join(sorted(gap,key=int)) or 'none detected'),str(s.get('review','')),'']
print(len(q),f);open('audit/plates241.md','w').write('\n'.join(out))
