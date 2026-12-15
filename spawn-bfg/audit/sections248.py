import json,re,collections
q=json.load(open('audit/missionQueue984.json'));out=['# 211 blueprints · missing headings and cross-references','Source extracts only. Reuse links do not license a merge. Unspecified rules left open.'];ct=collections.Counter()
for j,m in enumerate(q,1):
 for key in ['Forces','First turn','Game length and end','Victory conditions','Battlezone and set-up']:
  val=m['sections'].get(key,'');
  if key not in (m.get('screenFlags') or []) and val:continue
  status='campaign frame' if j==211 else 'linked Elaysion encounter' if 'Elaysion' in m['title'] else 'source cross-reference' if re.search('see |as per|refer|uses? |using |standard |as in ',val,re.I) else 'needs page check';ct[status]+=1;out.extend([f"### {j} · [{m['title']}]({m['sourcePdf']}) · {key} · {status}",str(m['pages']),val or 'No separate heading.',''])
print(ct);open('audit/sections248.md','w').write('\n'.join(out))
