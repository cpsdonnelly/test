import json,re,sys,collections
from pathlib import Path
D=Path('audit'); load=lambda p:(D/p).read_text()
cases=json.loads(load('roleSelection400.json'));diag={x['n']:x for x in map(json.loads,open(sys.argv[1]))};notes={l[:2]:l[3:] for l in load('replayReading400.txt').splitlines()}
base={e[:2]:e for e in re.split(r'(?=^\d\d  TUNED )',load('Tuned400-side-review.txt'),flags=re.M)[1:]};data={}
for f in D.glob('roleStudy*.txt'):
 for entry in re.split(r'(?=^@@ )',f.read_text(),flags=re.M)[1:]:
  k=entry[3:5];assert k not in data;data[k]=entry.split('\n',1)[1].strip().replace(' Game test:', '\nGame test:').replace(' Audit:', '\nAudit:');
assert len(data)==62 and set(data)==set(base)==set(cases)==set(diag)==set(notes)
intro=load('roleFramework400.txt'); report=[intro,'07    CASEBOOK    /    WORST WIN RATE FIRST\n\nNavigation: search for CASE and the two-digit number. Each case starts with the published goal as transcribed or the indicated trial interpretation, not a claim that the trial implements it. The learning limit and replay read take precedence over any historical shorthand.\n'];summary=['TUNED 400k / replay index — 62 selected defeats vs Normal.\nOne paired rerun per side, chosen for contrast. Not a new performance test. Numbers index the full report.\n']; detail=[];counts=collections.Counter();pct=-1
for n in sorted(data):
 e=base[n];head=e.splitlines()[0];label=head[4:];c=cases[n];s=c['side'];p=c['expected']['played'][0];assert c['seat'].split(':')[0]==head.split('[')[-1].strip(']') and ('ATTACKER' if p['role']=='a' else 'DEFENDER') in head
 stat=e.splitlines()[1];rate=float(stat.split('%')[0]);assert pct<=rate<40;pct=rate
 goal=next(x for x in e.splitlines() if x.startswith('Goal'));source=next(x for x in e.splitlines() if x.startswith('Source:'));evid=next(x for x in e.splitlines() if x.startswith('Evidence:'));pair=next(x for x in e.splitlines() if x.startswith('On these '));facs=next(x for x in e.splitlines() if x.startswith('Tuned factions recorded:'))
 goal={'19':'Goal: The larger Tau force needs an intact Fynd’yon exit. The smaller intercepting force can win even on a crippled crossing. Verify the actual side and actors: the simulation need not field them.', '25':'Goal: No separate clause verified. The inherited trial asks the defender to prevent intelligence returning and prevail under its reconnaissance verdict.', '54':'Goal: The sampled Distress call variant settles on fleet points. Do not treat a victory in this test as success on the four other ideas.', '30':'Goal: Credit a carrier kill to the Tyranids and escape with the responsible force. Verify hull versus unit attribution.'}.get(n,goal)
 m=re.match(r'[\d.]+% wins\s+•\s+(\d+) wins / (\d+) draws / (\d+) losses',stat);w,d,l=map(int,m.groups());assert w+d+l==sum(c['control']);stat=f'Tuned {w}W / {d}D / {l}L ({rate:.1f}% wins)   |   Normal same seat: '+ '/'.join(map(str,c['control']))+' W/D/L'
 rec=diag[n];assert rec['ok']==[True,True];rows=[]
 for name,b,ref in zip(['Tuned','Normal'],rec['rs'],[c['expected'],c['normal']]):
  a=b['diag'];assert {key:q for key,q in b.items() if key!='diag'}==ref;v=[i for i in a if i['kind']=='verdict'][-1];q=[i for i in a if i['before'] and i['before'][0]==s];moves=[i for i in q if i['kind']=='move'];end=' '.join(v['extra'][3].split()).replace(' · no awards','').strip(' ·');end=end[:220]+('…' if len(end)>220 else '');count=collections.Counter(i['kind'] for i in q);counts.update(count);outcome={0:'loss',1:'win',.5:'draw'}[b['score']];rows.append(f"{name} {outcome} · end T{v['turn']} · margin {b['margin']:+} · move proposals {len(moves)}, gun picks {count['gunPick']} · “{end}”")
  detail.append({'case':n,'mind':name,'slotsAtVerdict':v['ships'],'events':[{k:v for k,v in item.items() if k!='ships'} for item in a if item['kind'] in ('charged','capture','chargeWindow','verdict')], 'counts':dict(count)})
 study=re.sub(r'\n+(H[123] /)',r'\n\n\1',data[n]);assert re.findall('^H([123]) /',study,re.M)==['1','2','3'],n
 for chunk in re.split(r'^H[123] /',study,flags=re.M)[1:]:assert 'Game test:' in chunk and 'Audit:' in chunk,(n,chunk[:125]);
 case=f'CASE {n}  |  {label}';run=f"{c['f']['key']} · requested {c['f']['only']} · seat {s} · {p['own']} vs {p['enemy']}"; context=f"Training exposure through 400k: {c['seats']} counted seat appearances in {c['updates']}/200 update batches."
 report.append('\n'.join(['━'*36,case,stat,goal,source,'',evid,pair,facs,context,'','REPLAY   /   '+run,*rows,'Read: '+notes[n],'',study,'']))
 summary.append('\n'.join([case,stat,notes[n],'']))
report.append('END   /   62 sides • 186 hypotheses • 124 matched diagnostic runs. The game tests and audits attached to individual hypotheses are proposals, not completed interventions.')
out='\n'.join(report);assert max(map(len,out.splitlines()))<2000;print('roles',len(data),'runs',len(detail),'hypotheses',out.count('Game test:'),'audits',out.count('Audit:'),'counts',counts);(D/'Tuned400-investigation.txt').write_text(out);(D/'Tuned400-replay-index.txt').write_text('\n'.join(summary));(D/'roleTraceSummary400.json').write_text(json.dumps(detail,indent=1)+'\n')
