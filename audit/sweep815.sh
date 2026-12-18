#!/bin/bash
set -eu
out=$(mktemp -d /tmp/sweep815.XXXXXX);echo "$out";mkdir "$out/snaps"; cp -r *.js *.mjs *.json learned audit "$out/"; cd "$out";ln -s /tmp/eval221/node_modules node_modules
export WORKERS=4 BACKEND=js
run(){ local label=$1;shift; echo "$label";if "$@" >"$label.log" 2>&1;then tail -4 "$label.log";else echo "$label failed" >> failures;tail -c850 "$label.log";fi; }
run control env MATCHES=random:20 SCENS=all node sharpbench.mjs compare heur heur 1 sweep815
run labels env MATCHES=random:50 SCENS=all SNAP="$out/snaps" SNAPRATE=1 node sharpbench.mjs compare sharp heur 2 sweep815
epoch=$(node -e 'import("./learned/rules-epoch.mjs").then(m=>console.log(m.RULES_EPOCH))')
run pilot env EPOCH=$epoch SAMPLE=500 node audit/pilots558.mjs snaps/*.gz
run export node learned/export.mjs snaps data
run parity node learned/test.mjs data
run baselines node learned/baselines.mjs data
for spec in 8,4,3,0.5 8,4,3,1 8,4,3,2 8,8,3,1 12,4,3,1;do run "search$spec" env SEARCH=$spec MATCHES=random:50 SCENS=all node sharpbench.mjs compare search sharp 2 sweep815;done
if test -f failures;then cat failures;exit 1;fi
