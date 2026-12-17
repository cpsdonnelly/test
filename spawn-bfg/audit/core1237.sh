set -eu
unset SNAP VARIED
out=$(mktemp -d /tmp/core1237-XXXXXX);echo "$out"
(bash audit/linked1212.sh && node audit/mortalis340.mjs && bash audit/registry1236.sh && node audit/faction1055.mjs) >"$out/reg" 2>&1 || { head -c800 "$out/reg";exit 1; }
export MATCHES=random:40 WORKERS=4 GAMEDUMP=1 SCENS='fleet engage clash blockade raid'
for mind in heur sharp;do timeout 180 node sharpbench.mjs compare $mind heur 1 wide1237 >"$out/$mind" 2>&1 || { tail -c450 "$out/$mind";exit 1; };done
python3 - "$out" <<'PY'
from pathlib import Path
import json,sys
out=Path(sys.argv[1]);rows={};report=['Epoch 189 · no snapshots, policy changes or fan drafts. 40 mirrored core starts.']
for mind in ('heur','sharp'):
 lines=(out/mind).read_text().splitlines();g=[json.loads(l[5:]) for l in lines if l.startswith('GAME ')];assert len(g)==80
 rows[mind]={(q['key'],q['side'],q['scen']):q['vp'] for q in g};assert len(rows[mind])==80;report.append(lines[-1]);print(lines[-1])
assert rows['heur'].keys()==rows['sharp'].keys()
for k,v in sorted(rows['heur'].items()):report.append(f"{k}: Normal {v} Sharp {rows['sharp'][k]}")
Path('audit/core1237.md').write_text('\n\n'.join(report)+'\n');print('80 matched seat/scenario keys')
PY
