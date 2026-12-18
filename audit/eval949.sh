set -eu
game=$PWD; root=$(mktemp -d /tmp/fleet949-XXXX); echo "$root";cp *.js *.mjs *.json "$root/";cp -r learned "$root/"; cd "$root"
export MATCHES='gothic,incursion incursion,gothic' WORKERS=3 SCENS=fleet GAMEDUMP=1 SEARCH=3,1,2,1 LIMIT=500 VARIED=1
unset SNAP
for mode in heur:heur sharp:heur search:sharp;do timeout 800 node sharpbench.mjs compare ${mode%:*} ${mode#*:} 10 controlled949 >"$mode" 2>&1 || { tail -6 "$mode" |cut -c1-150;exit 1; };tail -1 "$mode";done
python3 - "$game" <<'PY'
from pathlib import Path
import json,sys
out=['# 949 independent diagnostic · 500 pts Fleet Battle, search 3/1/2/1, not 907. No promotion.'];base=None
for m in ['heur:heur','sharp:heur','search:sharp']:
 l=Path(m).read_text().splitlines();rows=[json.loads(x[5:]) for x in l if x.startswith('GAME ')];keys={(x['key'],x['side'],x['scen']) for x in rows};assert len(keys)==len(rows)==40 and all((k,1-s,c) in keys for k,s,c in keys);assert base is None or keys==base;base=keys;out.append(next(x for x in l if '40 games' in x))
Path(sys.argv[1]+'/audit/results949.md').write_text('\n\n'.join(out)+'\n');print(out)
PY
