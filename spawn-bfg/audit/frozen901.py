import json, pathlib, collections
from pathlib import Path
for tag in ['amLaa3','x48KqD']:
 root=Path('/tmp/fleet-batch-'+tag); file=root/'report.json'
 if not file.exists():continue
 report=json.loads(file.read_text()); rows=report['summary']; issues=report['failures']; counts=collections.Counter(r['name'].split('-')[0] for r in rows)
 lines=['# '+tag+' · final frozen run',f"{len(rows)} completed entries ({dict(counts)}), {len(issues)} failed entries. Results from this run only. See comparison883 for controls. A failed job is not a defeat.", '## Failed entries']
 for r in issues:lines.append('- '+r['name']+' · '+('timeout' if 'ETIMEDOUT' in r['msg'] else 'invalid warm-up fleet' if 'no valid fan10241' in (root/(r['name']+'.log')).read_text() else r['msg']))
 by={r['name']:r for r in rows}; flags=[k for k,r in by.items() if k.endswith('-heur-heur') and r.get('flag')];both=0
 lines+=['## ≥85% on one side for Normal; Sharp mirror beside it','Seat 0 / seat 1 / draws per mirrored fixture. Same-side concentration is a warning, not proof of imbalance.']
 def score(row):return '/'.join(str(round(row[k]*row['pairs'])) for k in ('attacker','defender','draw')) if row else 'missing'
 for name in flags:
  a=by[name];b=by.get(name.replace('heur','sharp'));same=b and any(min(a[k],b[k])>=.85 for k in ['attacker','defender']);both+=int(bool(same));lines.append('- '+name.split('-')[1]+' · '+score(a)+' · '+score(b)+(' **same side**' if same else ''))
 lines.append(f'{len(flags)} Normal flags, {both} same side on Sharp.'); print(lines[1],lines[-1]);Path('audit/frozen901-'+tag+'.md').write_text('\n'.join(lines)+'\n')
