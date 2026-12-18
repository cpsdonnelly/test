set -eu
unset SNAP VARIED
hash=$(sha256sum game.js fan678.js learned/rules-epoch.mjs)
out=$(mktemp -d);echo $out
export MODES=std MATCHES=random:2 WORKERS=2 GAMEDUMP=1 GOALS940=1
weights=$(node --input-type=module <<'JS'
import {loadGame} from './audit/loadgame.mjs';const a=await loadGame(['checkpoint193']);console.log(JSON.stringify(a.checkpoint193))
JS
)
export OPPW="$weights"
for id in 40005 90061 10416 70141 70211 30202 30511 60503 50501 90026 40011 40111;do SCENS=fan$id timeout 105 node sharpbench.mjs compare sharp sharp 1 epoch191A "$weights" >$out/$id 2>&1 || { tail -c440 $out/$id;exit 1; };done
test "$hash" = "$(sha256sum game.js fan678.js learned/rules-epoch.mjs)" || { echo RulesChanged; exit 1; }
python3 - "$out" <<'PY'
from pathlib import Path
import json,sys
out=[]
for p in sorted(Path(sys.argv[1]).glob('[0-9]*')):
 d=[json.loads(x[5:]) for x in p.read_text().splitlines() if x.startswith('GAME ')];assert len(d)==4
 for x in d:
  if x['side']==0:print(p.name,x['scen'],x['turns'],x['result'],[a['cargo'] for a in x['progress']]);out.append(x)
assert len(out)==24;Path('audit/drafts1244.json').write_text(json.dumps(out,indent=1))
PY
