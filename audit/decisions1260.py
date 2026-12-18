import json,pathlib,collections
p=pathlib.Path('audit');a=json.loads((p/'coverage968.json').read_text());assert len(a)==len(set(t['key'] for t in a))==211
f=['# Private draft review · 17 Dec','No sign-off. Literal objective references are not behaviour coverage. Keep master rulings including C8 through C11 and all prior flags; see source1260.']
for t in sorted(a,key=lambda t:(t['dep']!='reference',t['objective'],t['key'])):
 f.append(' · '.join([t['key'],t['name'],t['dep'],'bounds conflict' if t['bad'] else 'no rectangle conflict','objective reference' if t['objective'] else 'check shared or missing objective',str(t.get('note') or 'source comparison required')]))
(p/'decisions1260.md').write_text('\n\n'.join(f)+'\n');print(len(a),collections.Counter(t['dep'] for t in a))
