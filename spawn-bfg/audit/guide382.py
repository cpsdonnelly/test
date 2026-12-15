import json,re,collections
q=json.load(open('audit/missionQueue984.json'));maps=json.load(open('audit/mapPairs993.json'));c=collections.Counter();o=['# Scenario instructions and diagram audit · 211 records','Review of extracted text, not a new reading of every PDF. Links go to the source. Follow newer printed page rulings over extractions. A named parent is not permission to substitute a different edition.']
for i,x in enumerate(q,1):
 p=maps[str(i)];assert x['id']==p['id'];s=x['sections'];flags=[]
 for k in ['Forces','Battlezone and set-up','First turn','Game length and end','Victory conditions']:
  v=s.get(k,'');
  if not v or re.search('not (?:given|specified|stated|explicit)|unclear|as normal|see (?:the )?rulebook',v,re.I):flags.append(k);c[k]+=1
 art=bool(p['plates']);c['figure' if art else 'no paired figure']+=1
 o+=['## %d · [%s](%s)'%(i,x['title'],x['sourcePdf']),x['pages'],'Text referrals or blanks: '+(', '.join(flags) or 'none detected automatically; not signoff'),('Source figure paired' if art else 'No paired source diagram')+' · '+p['review']]
 for key in ['Battlezone and set-up','First turn','Game length and end','Victory conditions']:
  o+=['**'+key+'** '+s.get(key,'Missing')]
 o+=['Check before implementation: '+(x['review'] or 'Read original and verify distances, access and scoring independently.')]
o.insert(2,'Screening totals (overlap): '+str(dict(c)));print(c);open('audit/guide382.md','w').write('\n\n'.join(o))
