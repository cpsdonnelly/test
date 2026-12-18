import json,re,collections
q=json.load(open('audit/missionQueue984.json')); dependencies={int(i) for i in re.findall(r'^\[(\d+) ·',open('audit/parents153.md').read(),re.M)};blocked={int(i) for i in re.findall(r'^### (\d+) ·',open('audit/blocked276.md').read(),re.M)}
f=open('audit/queue288.md','w');print('# Scenario implementation tracker · #32\nReview only. These are source records, not a count of distinct missing games. Check for existing implementations, linked campaigns and alternate editions before building. No approval inferred. Each record needs source and map signoff, legal fleets in both seats, deployment, objectives, score/end, AI, touch controls, replay, awards check and publication status. Follow corrections 257 before older evidence.\n',file=f)
assert len(q)==len(set(m['id'] for m in q))==211 and not any(m['approved'] for m in q)
assert len(dependencies)==34 and len(blocked)==32
for lane in dict.fromkeys(m['lane'] for m in q):
 print('\n##',lane,file=f)
 for i,m in enumerate(q,1):
  if m['lane']!=lane:continue
  labels=['review'];
  if i in dependencies:labels+=['parent source']
  if i in blocked:labels+=['check earlier hold']
  if i==48:labels+=['offset inset vs centreline']
  print('- [ ]',i,'['+m['title']+']('+m['url']+') · [print]('+m['sourcePdf']+')',m['pages'],'·',', '.join(labels),file=f)
print('\n## Outside the initial register\n- [ ] Warp Rift 43 pp47–48: Queenslayer Vanguard base selector and three linked modifications. Verify parent versions; do not multiply this into standalone entries.\n- [ ] Reconcile any later source discoveries before claiming completeness.',file=f)
