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
 timeout 200 node sharpbench.mjs compare sharp $x 1 wide1237 "$weights" >$out/$x 2>&1 || { tail -c550 $out/$x;exit 1; };done
python3 - "$out" <<'PY'
from pathlib import Path
import json,sys
p=Path(sys.argv[1]);r=['Epoch 189 · standard. Saved Hard weights via Sharp bench vs Normal and vs fixed base Sharp. Matching wide1237; same 40 starts not new evidence. No search, snapshots, learning or adoption. Not every live Hard-only branch.'];rows=[]
for m in ['heur','sharp']:
 lines=(p/m).read_text().splitlines();d={(q['key'],q['side'],q['scen']):q['vp'] for q in (json.loads(l[5:]) for l in lines if l.startswith('GAME '))};assert len(d)==80 and all(str(k)+':' in Path('audit/core1237.md').read_text() for k in d);rows.append(d);r.append('Saved weights vs '+m+' · '+lines[-1]);print(r[-1])
r.extend(str(k)+' vs Normal '+str(v)+' vs base '+str(rows[1][k]) for k,v in sorted(rows[0].items()));Path('audit/matched1239.md').write_text('\n\n'.join(r)+'\n')
PY
