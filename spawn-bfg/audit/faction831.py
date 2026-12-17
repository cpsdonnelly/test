from pathlib import Path
import re,json,subprocess,tempfile
p=Path('audit'); index=json.loads((p/'upgrade-index.json').read_text());rows=(p/'ships.md').read_text().split('## ');missing=(p/'ships816.txt').read_text().split('unmatched (31): ')[1];hulls=re.findall(r'(?:^|, )([a-z][a-z0-9]+) \(',missing);out=['# 831 · Source pointers, not behavioural passes']
for h in hulls:
 refs=[r.splitlines()[0] for r in rows if re.search(r'(?m)^PROFILE: .*\b'+h+r'\b',r)];out.append(h+' · '+(', '.join(refs) or 'manual review'))
for line in (p/'ups816.txt').read_text().splitlines():
 m=re.match(r'(\w+) "',line)
 if m:out.append(line.split(', rules')[0]+' · '+str(index.get(m[1],'manual review')))
(p/'sources831.md').write_text('\n\n'.join(out)+'\n');print('hulls',len(hulls),'rows',len(out));d=Path(tempfile.mkdtemp(prefix='faction831-'));print(d)
for n in 'bio467 brood173 brood239 broodReload174 chaos220 chaos461 navy383 navy396 ork123 ork325 ork328 tau205'.split():
 try:
  r=subprocess.run(['node',str(p/(n+'.mjs'))],capture_output=True,text=True,timeout=1200);(d/n).write_text(r.stdout+r.stderr);print(n,r.returncode,(r.stderr[-350:] if r.returncode else r.stdout[-80:]))
 except Exception as e: print(n,e)
