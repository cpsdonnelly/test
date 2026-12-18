import json,collections,re,statistics,sys
records=collections.defaultdict(dict)
for name in sys.argv[1:]:
 for l in open(name):
  x=json.loads(l);k=x['tier'] if 'width' not in x else 'hard %s / %s'%(x['width'],x['beam']);pair=(x['seed'],x['seat']);assert pair not in records[k];records[k][pair]=x
seeds=[s for s in range(13501,13509) if all((s,p) in group and group[s,p]['result'] for group in records.values() for p in [1,2])];print('# Tactica • native tier study, 14 December 2026\n\nClaude’s Python headless game, not Spawn’s Normal or Sharp. 290 points each, Lunar and Dauntless; mirrored 40cm horizontal separation with seed-dependent lateral offset, Ld8, 120x90 board, 8-turn limit, both seats vs native Normal. Eight planned seeds 13501–13508. Pilot receives one point for a win, half for draw. Shared seed is not a guarantee of identical downstream rolls. No policy changes. Completed fully paired seeds:',seeds,'\n\nPilot | W | D | L | Score | Game seconds (median) | Search moves logged | Depth reached (histogram) | Budget cuts | Mean work/move\n---|---:|---:|---:|---:|---:|---:|---|---:|---:')
for k,g in records.items():
 scores=[];times=[];work=[];depth=collections.Counter();cuts=0
 for s in seeds:
  for p in [1,2]:
   r=g[s,p];w=r['result']['winner'];assert w in (1,2,None,0);scores.append(.5 if not w else int(w==p));times.append(r['elapsed'])
   for l in r['search']:
    if ' P%d_'%p not in l:continue
    d,c,u=map(int,re.search('deepest (\\d+), .*? (\\d+) cut, (\\d+) work',l).groups());depth[d]+=1;cuts+=c;work.append(u)
 print(k,scores.count(1),scores.count(.5),scores.count(0),sum(scores),round(statistics.median(times),2) if times else '-',len(work),str(dict(sorted(depth.items()))),cuts,round(statistics.mean(work)) if work else '-',sep=' | ')
print('\nTime includes the opponent, under concurrent training, not a hardware benchmark. Missing search logs do not imply no computation. Width variants change ordinary root count and/or reply beam only on Hard; default Hard 12 / [4,3], 66,000 work cap, same depth rule and mandatory strategy moves. Equal ceiling, not equal actual work. Default tiers have different budgets. Small mirror sample; not a general difficulty ranking. No pooling with prior probes.')
