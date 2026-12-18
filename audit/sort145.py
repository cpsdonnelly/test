import re,collections
from pathlib import Path
rows=re.split(r'^## (\d+) · ',Path('audit/gaps136.md').read_text(),flags=re.M)
groups={
'Parent rules or external mission to consult': [36,61,64,68,69,81,82,85,89,91,100,117,118,123,125,126,127,128,131,135,137,147,154,155,165,173,178,179,180,182,204,207,209,211],
'Apparent source omissions or broken extraction': [33,109],
'Instructions present but figure incomplete or misleading': [10,12,13,15,16,17,45,60,96,151,184,194,197,198,200,201],
'Conflicting readings or uncertain marks': [7,23,34,38,56,62,63,79,97,107,122,134,140,152,174],
'Local setup detail not established by the reviewed material': []}
by={int(k):v for k,v in zip(rows[1::2],rows[2::2])};assert len(by)==96
last=list(groups)[-1];groups[last]=sorted(set(by)-set(sum(groups.values(),[])));assert collections.Counter(by.keys())==collections.Counter(sum(groups.values(),[]))
o=['# Blueprint triage · 14 December 2026','Review judgement, not rules. One primary next action per flagged item; other problems can coexist. Numbers refer to the 211-entry catalogue. Based on the earlier text/map comparison, not a fresh PDF transcription. A missing measurement in an extract does not prove an omission in print. Earlier flags below are preserved verbatim; atlas corrections on pages 280–292 supersede drawings, not the original rules. No play changes.','']
for g,ids in groups.items():o+=['- '+g+' — '+str(len(ids))];print(g,len(ids))
for g,ids in groups.items():
 o+=['','## '+g,'']
 for i in ids:o+=['### '+str(i)+' · '+by[i].strip(),'']
Path('audit/triage145.md').write_text('\n'.join(o))
