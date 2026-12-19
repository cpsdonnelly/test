#!/usr/bin/env bash
# Isolated epoch 210. Frozen code and one writer. First start or explicit resume.
set -euo pipefail
base=/workspace/sharp2m4545
dir=/workspace/sharp210
exec 8<"$base/lock";flock -n -x 8
if [ ! -e "$dir" ];then
 mkdir "$dir" "$dir/src" "$dir/src/audit" "$dir/src/learned" "$dir/reports"
 cp *.js sharpbench.mjs pilotTune.mjs "$dir/src/"
 cp learned/*.mjs learned/package.json "$dir/src/learned/"
 cp audit/{pilotMilestone,pilotReference,matchedPilot,pilotWins,loadgame,settleTest}.mjs "$dir/src/audit/"
 cp "$base/reference110k" "$dir/reference110k"
 (cd "$dir/src";sha256sum *.js *.mjs learned/*.mjs audit/*.mjs ../reference110k >../frozen.sha256)
fi
cd "$dir/src"
exec 9>../lock;flock -n 9
exec >>../log 2>&1
trap 'echo $? >../stopped' EXIT
if [ -e ../stopped ];then mv ../stopped ../stopped.$(date +%s);fi
sha256sum -c --quiet ../frozen.sha256
node --version
[ "$(node -p process.versions.node)" = 24.14.0 ]
export PILOT_REFERENCE=../reference110k SHARP922=1 SCENS=all MATCHES=random:100 WINW=3 VARIED=1 OPP=mix WORKERS=4 RECYCLE=300 SNAP=../snap SNAPRATE=24 NO_CHECKS=1
node sharpbench.mjs tune 1000 5 ../ledger & pid=$!;echo "$pid" >../pid
wait "$pid"
