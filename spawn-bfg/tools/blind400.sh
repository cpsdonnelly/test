#!/usr/bin/env bash
# Independent checkpoint read. No changes to the frozen runner, no SNAP, no promotion.
set -euo pipefail
root=/workspace/sharp210
out=/workspace/battle-blind400
node=/tmp/fleet-runtime/node_modules/node24/bin/node
mkdir -p "$out"
exec 9>"$out/lock"; flock -n 9
if test -s "$out/report.json"; then cat "$out/report.json"; exit; fi
trap 'echo "failed at line $LINENO" >"$out/status"' ERR
[ "$("$node" -v)" = v24.14.0 ]
(cd "$root/src"; sha256sum --quiet -c ../frozen.sha256)
cp -r "$root/src" "$out/"
cp "$root/reference110k" "$out/"
cp tools/blind400.mjs "$out/src/"
cp tools/sharpWatch.py "$out/watch.py"
cd "$out/src"
python3 - <<'PY'
from pathlib import Path
p=Path('sharpbench.mjs'); s=p.read_text(); marker="  if(mode==='holdout'){"
assert s.count(marker)==1
p.with_name('checkpoint.mjs').write_text(s.replace(marker,"""  if(mode==='blind400'){
    try{
      const {blind}=await import('./blind400.mjs')
      await blind({params:PARAMS,config:pilotConfig(),fixtures,run,scenarios:SCEN_LIST})
    }finally{await Promise.all(pool.map(w=>w.terminate()))}
    process.exit(0)
  }
"""+marker))
PY
"$node" --check checkpoint.mjs
"$node" --check blind400.mjs
# Same imports and fixtures as the run. No games until the atomic milestone.
env -i PATH="$PATH" SHARP922=1 SCENS=all MATCHES=random:100 WINW=3 VARIED=1 OPP=mix WORKERS=2 RECYCLE=300 "$node" checkpoint.mjs factions >../preflight
printf 'armed epoch 210 at 400000\n' >../status
python3 ../watch.py 400000 >../milestone
if ! test -s "$root/reports/400000.json"; then cat ../milestone; echo 'training stopped before 400k' >../status; exit 2; fi
cp "$root/reports/400000.json" ../milestone.json
head -n 200 "$root/ledger" >../prefix
printf 'testing epoch 210 checkpoint 400000\n' >../status
env -i PATH="$PATH" SHARP922=1 SCENS=all MATCHES=random:100 WINW=3 VARIED=1 OPP=mix WORKERS=2 RECYCLE=300 "$node" checkpoint.mjs blind400 >../log
cat ../report.json
echo complete >../status
