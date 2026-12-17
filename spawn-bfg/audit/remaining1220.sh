set -eu
out=$(mktemp -d);echo "$out"
for n in front1217 editor1056 campaign296 fit253 markers1065 allow1151;do node audit/$n.mjs >$out/$n 2>&1 || { tail -c500 $out/$n;exit 1; };echo PASS $n;done
bash audit/priority1218.sh >$out/priority
bash audit/consolidate1215.sh >$out/reg
export MATCHES=random:2 GAMEDUMP=1 WORKERS=2
unset SNAP
for id in 40005 90061 10416 70141 70211 30202 30511 60503 50501 90026 40011 40111;do SCENS=fan$id timeout 75 node sharpbench.mjs compare sharp sharp 1 test1220 >$out/$id 2>&1 || { tail -c250 $out/$id;exit 1; };done
python3 - "$out" <<'PY'
import json,pathlib,sys
rows=[]
for p in sorted(pathlib.Path(sys.argv[1]).glob('[0-9]*')):
 games=[json.loads(v[5:]) for v in p.read_text().splitlines() if v.startswith('GAME ')];assert len(games)==4
 for g in games:
  if not g['side']:rows.append([p.name,g['key'],g['result'],g['turns']])
print(rows);pathlib.Path('audit/sample1220.json').write_text(json.dumps(rows,indent=1))
PY
