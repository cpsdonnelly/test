import json,collections,pathlib
rows=json.load(open('audit/drafts1244.json'));assert len(rows)==24
lines=['Epoch 191 · Hard weights both sides, two first legs per mission. Diagnostic only. No comparison across epochs or balance approval.']
for k in sorted(set(x['scen'] for x in rows)):
 g=[x for x in rows if x['scen']==k];assert len(g)==2
 lines.append(k+' '+str([x['result'] for x in g])+' turns '+str([x['turns'] for x in g])+' escapes '+str([[s['exit'] for s in x['progress']] for x in g]))
print('\n'.join(lines));pathlib.Path('audit/summary1245.md').write_text('\n\n'.join(lines)+'\n')
