set -eu
unset SNAP VARIED
out=$(mktemp -d /tmp/core1251-XXXXXX);echo "$out"
(bash audit/linked1212.sh && node audit/mortalis340.mjs && bash audit/registry1236.sh && node audit/faction1055.mjs) >"$out/reg" 2>&1 || { head -c800 "$out/reg";exit 1; }
export MODES=std MATCHES=random:40 WORKERS=4 GAMEDUMP=1 SCENS='fleet engage clash blockade raid'
for mind in heur sharp;do timeout 180 node sharpbench.mjs compare $mind heur 1 fresh1251 >"$out/$mind" 2>&1 || { tail -c450 "$out/$mind";exit 1; };done
python3 - "$out" <<'PY'
from pathlib import Path
import json,sys
out=Path(sys.argv[1]);rows={};report=['Epoch 191 · no snapshots, policy changes or fan drafts. 40 mirrored core starts.']
for mind in ('heur','sharp'):
 lines=(out/mind).read_text().splitlines();g=[json.loads(l[5:]) for l in lines if l.startswith('GAME ')];assert len(g)==80
 rows[mind]={(q['key'],q['side'],q['scen']):q['vp'] for q in g};assert len(rows[mind])==80;report.append(lines[-1]);print(lines[-1])
assert rows['heur'].keys()==rows['sharp'].keys()
for k,v in sorted(rows['heur'].items()):report.append(f"{k}: Normal {v} Sharp {rows['sharp'][k]}")
Path('audit/core1251.md').write_text('\n\n'.join(report)+'\n');print('80 matched seat/scenario keys')
PY
set -eu
unset SNAP VARIED OPPW
out=$(mktemp -d);echo $out
export MODES=std MATCHES=random:40 WORKERS=4 GAMEDUMP=1 SCENS='fleet engage clash blockade raid'
weights=$(node --input-type=module <<'JS'
import {loadGame} from './audit/loadgame.mjs';const a=await loadGame(['checkpoint193']);console.log(JSON.stringify(a.checkpoint193))
JS
)
for x in heur sharp;do
 if [ "$x" = sharp ];then export OPPW='{}';fi
 timeout 200 node sharpbench.mjs compare sharp $x 1 fresh1251 "$weights" >$out/$x 2>&1 || { tail -c550 $out/$x;exit 1; };done
python3 - "$out" <<'PY'
from pathlib import Path
import json,sys
p=Path(sys.argv[1]);r=['Epoch 191 · standard. Saved Hard weights via Sharp bench vs Normal and vs fixed base Sharp. Matching fresh1251; same 40 starts not new evidence. No search, snapshots, learning or adoption. Not every live Hard-only branch.'];rows=[]
for m in ['heur','sharp']:
 lines=(p/m).read_text().splitlines();d={(q['key'],q['side'],q['scen']):q['vp'] for q in (json.loads(l[5:]) for l in lines if l.startswith('GAME '))};assert len(d)==80 and all(str(k)+':' in Path('audit/core1251.md').read_text() for k in d);rows.append(d);r.append('Saved weights vs '+m+' · '+lines[-1]);print(r[-1])
r.extend(str(k)+' vs Normal '+str(v)+' vs base '+str(rows[1][k]) for k,v in sorted(rows[0].items()));Path('audit/matched1251.md').write_text('\n\n'.join(r)+'\n')
PY
