set -eu
unset SNAP VARIED
out=$(mktemp -d /tmp/control1155-XXXXXX); echo "$out"
export MATCHES=random:20 WORKERS=4 GAMEDUMP=1 SCENS='fleet engage clash blockade raid'
timeout 300 node sharpbench.mjs compare heur heur 1 core1155 >"$out/normal.log" 2>&1 || { tail -c700 "$out/normal.log";exit 1; }
python3 - "$out" <<'PY'
import sys,json,collections,pathlib
p=pathlib.Path(sys.argv[1]); lines=(p/'normal.log').read_text().splitlines(); games=[json.loads(l[5:]) for l in lines if l.startswith('GAME ')]; assert len(games)==40,len(games)
pairs=collections.defaultdict(dict)
for g in games:pairs[g['key']][g['side']]=g
assert len(pairs)==20 and all(set(v)=={0,1} for v in pairs.values());assert all(v[0]['scen']==v[1]['scen'] for v in pairs.values())
report=['Epoch 167 · Normal versus Normal, core controls only. 20 starts, two seats per start. Not policy evaluation, no fan training.',lines[-1],'Matching VP in both legs: '+str(sum(v[0]['vp']==v[1]['vp'] for v in pairs.values()))+'/20']
for k,v in sorted(pairs.items()):report.append(f"{k} {v[0]['scen']} {v[0]['vp']} / {v[1]['vp']}")
pathlib.Path('audit/control1155.md').write_text('\n\n'.join(report)+'\n');print(*report[:3],sep='\n')
PY
