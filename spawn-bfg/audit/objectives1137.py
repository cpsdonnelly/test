import sys,glob,json,collections
for path in sorted(glob.glob(sys.argv[1]+'/fan*')):
 games=[json.loads(s[5:]) for s in open(path) if s.startswith('GAME ')]
 pairs={q['key']:q for q in games if q['side']==0}
 print(path.split('/')[-1],len(games),len(pairs),'first leg results',dict(collections.Counter(q['result'] for q in pairs.values())), 'exits',[q['progress'][0]['exit'] for q in pairs.values()],'prize escapes',sum(q.get('prototype',{}).get('escaped',False) for q in pairs.values()))
