import json,statistics
out=['# Destroy the Docks · v1348','90 starts per attacking pilot (seeds 1–90), same default Imperial attacking list against default Chaos with Normal defence. No seat swap. Battle dice can diverge after choices. Only complete objectives count as wins. Frozen 304k Hard, not subsequent tuning.','Pilot | wins | seven structures | reserve quota | mean structures | best','---|---:|---:|---:|---:|---:']
for p in ['hard','stock','normal']:
 r=json.load(open('/tmp/dock218'+p));assert len(r)==90
 t=[a['stations']+a['dock']+a['inner'] for a in r];out.append(f"{p} | {sum(a['won'] for a in r)} | {t.count(7)} | {sum(a['lost']>=a['need'] for a in r)} | {statistics.mean(t):.2f} | {max(t)}")
 from collections import Counter
 out.append('') if False else None
 print(p,Counter((a['stations'],a['dock']) for a in r))
print('\n'.join(out));open('audit/docks218.md','w').write('\n'.join(out))
