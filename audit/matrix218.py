import json, re
q=json.load(open('audit/missionQueue984.json'));out=['# Reference review — no approvals','Text and diagram comparisons to guide manual review. Metrics in text are not necessarily deployment marks. No distances inferred from artwork.']
for n,a in enumerate(q,1):
 s=a['sections'];b=s.get('Battlezone and set-up','');d=s.get('Diagram','');v=s.get('Victory conditions','');u=s.get('Unclear text','');cm=lambda t:set(re.findall(r'(?<!\d)(\d+)\s*cm',t,re.I));dirs=lambda t:set(re.findall(r'\b(north|south|east|west|short|long)\b',t,re.I))
 out.extend([f"\n## {n} [{a['title']}]({a['url']})",'Setup only (cm): '+', '.join(sorted(cm(b)-cm(d)))+' · diagram only: '+', '.join(sorted(cm(d)-cm(b)))+' · direction words in one only: '+', '.join(sorted(dirs(d)^dirs(b))) if d and b else 'See atlas / combined text. No direct pair.',b,d,v,u])
open('/tmp/review218.md','w').write('\n\n'.join(out))
