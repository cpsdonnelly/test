# Offline extension only. Never write the archive, original search schedule or training files.
from search20Read import root,more,read,merge
import os,subprocess,collections,json,shutil,fcntl,sys
from pathlib import Path
more.mkdir(exist_ok=True);lock=open(more/'lock','w');fcntl.flock(lock,fcntl.LOCK_EX|fcntl.LOCK_NB)
node='/tmp/fleet-runtime/node_modules/node24/bin/node'
source=more/'src';planfile=more/'schedule.json';obs=more/'observed.jsonl';obs.touch()
if not source.exists():
 shutil.copytree(root/'src',source)
 for k in ['milestone.json','prefix']:shutil.copyfile(root/k,more/k)
assert (source/'compare.mjs').read_bytes()==(root/'src/compare.mjs').read_bytes()
base=json.loads((root/'schedule.json').read_text()); assert len(base)==635
seats=collections.defaultdict(list)
for t in base:
 p=t['ref']['played'][0]
 if t['f']['only']==p['scenario']:seats[t['n']].append(t)
assert len(seats)==62
plan=json.loads(planfile.read_text()) if planfile.exists() else []
# Use harness matchup sampler, with independent tags. Actual scenario and side checked again after play.
env=dict(PATH=os.environ['PATH'],SHARP922='1',SCENS='all',MATCHES='random:100',WINW='3',VARIED='1',OPP='mix',WORKERS='5',RECYCLE='300',SEARCH='8,4,3,1,1',NO_CHECKS='1')
if not (more/'draws.json').exists():
 code=(source/'compare.mjs').read_text();mark="  if(mode==='searchPairs'){";assert code.count(mark)==1
 code=code.replace(mark,"""  if(mode==='draw20'){
    writeFileSync('../draws.json',JSON.stringify(Object.fromEntries(Array.from({length:62},(_,i)=>{const n=String(i+1).padStart(2,'0');return [n,fixtures('fresh-search400-v1/'+n,1)]}))))
    await Promise.all(pool.map(w=>w.terminate()));process.exit(0)
  }
"""+mark)
 (source/'draw20.mjs').write_text(code); subprocess.run([node,'draw20.mjs','draw20'],cwd=source,env=env,check=True)
draws=json.loads((more/'draws.json').read_text())
# Rath: retain all original draws, then use a separate seeded block under the same sampler.
if '--final' in sys.argv and len(draws['58'])==100 and sum(t['n']=='58' for t in plan)>=97:
 extra=more/'rath23.json'
 if not extra.exists():
  code=(source/'draw20.mjs').read_text().replace('fresh-search400-v1/','fresh-search400-v2/').replace('../draws.json','../rath23.json')
  assert '../rath23.json' in code and 'fresh-search400-v2/' in code
  (source/'rath23.mjs').write_text(code)
  subprocess.run([node,'rath23.mjs','draw20'],cwd=source,env=env,check=True)
 draws['58']+=json.loads(extra.read_text())['58']
 assert len(set(f['key'] for f in draws['58']))==200
for batch in range(101):
 valid,bad,left=read(more,False) if plan else ([],[],[])
 used=collections.Counter(t['n'] for t in plan)
 if '--final' in sys.argv:
  old,excluded,pending=read(root,True);assert not pending,'original run still pending';archive=[t for t,a,b in old]
 else:archive=base
 count=collections.Counter(t['n'] for t in archive+[x[0] for x in valid]+left)
 assert not any(v>20 for v in count.values())
 while min(count.get(n,0) for n in seats)<20:
  for n in sorted(seats):
   if count[n]>=20:continue
   assert used[n]<len(draws[n]),('inspect repeated exclusions',n)
   t=seats[n][0];f=dict(draws[n][used[n]],only=t['f']['only']);r=t['ref']['played'][0]
   expected={k:r[k] for k in ['scenario','side','role','rules']};expected.update(key=f['key'],match=f['match'])
   plan.append(dict(id=len(plan),n=n,side=t['side'],gate=t['gate'],f=f,ref={'played':[expected]}));count[n]+=1;used[n]+=1
 assert len(count)==62 and set(count.values())=={20} and len({x['f']['key'] for x in archive+plan})==len(archive)+len(plan)
 assert all(x['gate']==(x['n']!='02') for x in plan)
 tmp=planfile.with_suffix('.tmp');tmp.write_text(json.dumps(plan,indent=1));tmp.replace(planfile)
 print('20 pairs x',len(count),'sides. archived scheduled or validated:',len(archive),'fresh scheduled:',len(plan),'fresh valid:',len(valid),'excluded:',len(bad),flush=True)
 if len(valid)+len(archive)==1240:
  if '--final' in sys.argv:assert merge()
  else:print('Fresh comparison finished. Join when archived batch completes: python3 audit/search20.py --final')
  break
 if '--prepare' in sys.argv:break
 with open(more/'run.log','a') as log:
  # Isolate a stalled arm as an error for normal paired exclusion and replacement.
  runner=(source/'compare.mjs').read_text()
  oldguard="console.error('Stalled pair',jobs[i].key);process.exit(2)"
  assert runner.count(oldguard)==1 and runner.count('1200000):null')==1
  # Wall-clock allowance only. Keep seeds, game turn limit, search depth, dice and order unchanged.
  runner=runner.replace(oldguard,"console.error('Timed out',jobs[i].key);done({error:'4 hour timeout'})").replace('1200000):null','14400000):null')
  assert '14400000):null' in runner
  if '--final' in sys.argv:
   # Publish a partial table only from the paired validator, never from the scheduled count.
   subprocess.run([sys.executable,'audit/searchOutOf20.py'],check=True)
  (source/'timeout20.mjs').write_text(runner)
  subprocess.run([node,'timeout20.mjs','searchPairs'],env=env,cwd=source,stdout=log,stderr=log,check=True)
else:raise RuntimeError('check exclusions')
