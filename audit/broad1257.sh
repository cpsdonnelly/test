set -eu
unset SNAP VARIED OPPW
export MODES=std MATCHES=random:20 WORKERS=4 GAMEDUMP=1 SCENS='fleet engage clash blockade raid'
d=$(mktemp -d);echo $d
weights=$(node --input-type=module <<'JS'
import {loadGame} from './audit/loadgame.mjs';const a=await loadGame(['checkpoint193']);console.log(JSON.stringify(a.checkpoint193))
JS
)
for m in heur sharp;do timeout 160 node sharpbench.mjs compare $m heur 1 broad1257 "$weights" >$d/$m 2>&1 || { tail -c400 $d/$m;exit 1; };done
python3 - "$d" <<'PY'
from pathlib import Path
import json,sys
p=Path(sys.argv[1]);w=['Epoch 192 · fresh standard 20 paired starts, control and checkpoint193, no adoption.'];r=[]
for m in ['heur','sharp']:
 lines=(p/m).read_text().splitlines();q=[json.loads(s[5:]) for s in lines if s.startswith('GAME ')];r.append({(v['key'],v['scen'],v['side']):v['vp'] for v in q});w.append(lines[-1]);print(lines[-1])
assert len(r[0])==40 and r[0].keys()==r[1].keys();w.extend(str(k)+' '+str(r[0][k])+' '+str(r[1][k]) for k in sorted(r[0]));Path('audit/broad1257.md').write_text('\n\n'.join(w)+'\n')
PY
