import json,re
q=json.load(open('audit/missionQueue984.json'));out=['# Deployment geometry • review only','Only text clauses, not measured pixels. No size inferred for an unstated axis.']
for n,m in enumerate(q,1):
 sections=m['sections'];t='\n'.join(v for k,v in sections.items() if re.search('set.up|deploy|battlezone',k,re.I));dim=re.findall(r'(\d+)\s*(?:cm)?\s*[x×]\s*(\d+)\s*cm',t,re.I);edges=[l for l in t.splitlines() if re.search(r'(?:from|of|within) (?:any|each|all|either|every|both|a|the) (?:table |long |short )?edge',l,re.I) and re.search(r'\d+\s*cm',l)]
 if not edges:continue
 out.extend([f"## [{n} · {m['title']}]({m['sourcePdf']}) · {m['pages']}", 'Explicit size pairs: '+str(dim) if dim else 'No explicit size pair found; do not assume 120×80.',*edges]);
 if m.get('review'):out.append(m['review'])
print(len([i for i in out if i.startswith('## ')]));open('audit/geometry247.md','w').write('\n\n'.join(out))
