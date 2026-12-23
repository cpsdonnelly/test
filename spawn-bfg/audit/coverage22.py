from search20Read import read,root,more,collections,json,Path
from finish20 import validate
old,x,w=read(root,True);new,y,z=read(more,False)
c=validate(old+new,False); pending=collections.Counter(t['n'] for t in w+z)
plan=[t for d in (root,more) for t in json.loads((d/'schedule.json').read_text())]
keys={t['f']['key'] for t in plan};assert len(keys)==len(plan)
draws=json.loads((more/'draws.json').read_text());used=collections.Counter(t['n'] for t in plan[635:]);assert len(c)==62
need=0
for n in c:
 gap=20-c[n]-pending[n];assert gap>=0
 future=draws[n][used[n]:used[n]+gap];assert len(future)==gap
 for f in future:assert f['key'] not in keys;keys.add(f['key'])
 need+=gap
print('verified, pending, still to schedule, exclusions:',sum(c.values()),sum(pending.values()),need,len(x)+len(y));print('sides by verified count',sorted(collections.Counter(c.values()).items()))
with open('PROGRESS.md','a') as f:f.write(f'\n22 Dec · Coverage audit across 62 sides: {sum(c.values())} verified, {sum(pending.values())} pending, {need} replacements still to schedule after current batches. Distinct unused matchups available for all current gaps. No projection counted as played.\n')
