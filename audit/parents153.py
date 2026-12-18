import json
q=json.load(open('audit/missionQueue984.json'))
groups=[('Planetary Assault',192,[61,64,81,91,125,127]),('Surprise Attack',None,[82,118]),('Cruiser Clash',None,[89,155,180]),('Escalating Engagement',188,[100,117]),('Fleet Engagement',190,[135,147,173,182]),('Blockade Run',185,[131,154,179]),('The Bait',195,[137,178]),('Convoy',187,[165,207]),('Armada 136',None,[68,69]),('Armada 150',None,[85]),('Raid selector',None,[36,128]),('Multiple parent scenarios',None,[209]),('Vagaries of War',None,[211]),('Magazine 8',118,[123]),('Magazine 4',30,[126]),('Warp Rift 28',83,[204])]
rows={i:(s,p) for s,p,ids in groups for i in ids};assert len(rows)==34
o=['# 34 blueprint dependencies · 14 December 2026','Review references only. Never import another edition’s measurements silently. Numbers are catalogue IDs; follow each source for physical page information. No new playable scenario.','', 'Sheet | Parent to consult | Catalogue link | Relationship','---|---|---|---']
def link(i):
 a=q[i-1];return f"[{i} · {a['title']}]({a['url']})"
for i,(s,p) in sorted(rows.items()):
 if i==69:p=68
 kind='Direct reference, further dependencies possible' if i in (123,126,69) else 'Counterpart, not a parent' if i==204 else 'BBGM comparison only, not original rulebook' if p else 'Original source or selection still needed'
 o.append(f"{link(i)} | {s} | {link(p) if p else '—'} | {kind}")
o+=['','## Exceptions and edition boundaries','','- 123 → 118 → Surprise Attack p72. Magazine 18 supplies 665 vs 1,990. Magazine 8 states 33% with example 660 vs 2,000; literal 33% of 1,990 is 656.7. Do not silently rebalance. The campaign route Guidus Prime to Antioc is not a deployment heading.','- 126 → 30. Magazine 18 has 875 Imperial and 1,485 Chaos with special transport terms. PDF 7 confirms warships 245+110+160+205+155=875. P-481 adds 90+90+60+60+20+20+30+20=390, for 1,265 calculated, not a VP valuation. Magazine 4 PDF 10–11 supplies Evacuation, not the campaign points.','- 69 → 68 → Armada 136. Part one alone is not a complete terrain key. Do not substitute the Magazine 14 Gauntlet.','- 135 calls for normal formation selection; 147 specifically requires map A, white for Tau. No universal A layout.','- 165 offers an alternate Gauntlet setup without Ork entries. 209 is several ideas requiring separate parent maps, not a single setup.','- 204 ↔ 83: compare Pirate Hulks editions, not two independent missions. 211 needs campaign rules, not tactical coordinates. 36 and 128 require a selected mission.']
for i in [118,30,68,83]:
 x=q[i-1];o+=['','## '+link(i),x['source']+' · '+x['pages'],''];
 for k,v in x['sections'].items():o+=['### '+k,v,'']
open('audit/parents153.md','w').write('\n'.join(o))
