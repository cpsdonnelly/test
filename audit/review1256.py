import pathlib,json,collections
rows=json.load(open('audit/drafts1244.json')); warnings=collections.defaultdict(list)
for r in rows:warnings[r['scen']].append((r['result'],r['turns'],tuple(q['cargo'] for q in r['progress'])))
s=['# Epoch 191 first legs only, not new matches or evidence of balance','Keep flags946, review851 and priority1245. Repeated winning seat = inspect objectives, not proof of side advantage. 192 changes Belis patrols.']
for k,v in sorted(warnings.items()):s.append(k+' · '+('same seat' if len(set(t[0] for t in v))==1 else 'split')+' · outcome, turns, cargo '+str(v))
pathlib.Path('audit/review1256.md').write_text('\n\n'.join(s)+'\n')
