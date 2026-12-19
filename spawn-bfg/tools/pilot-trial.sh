#!/usr/bin/env bash
# After the baseline finishes. Never write to or restart the baseline.
set -euo pipefail
ref=$(realpath "${1:?frozen Sharp reference dir}")
trial=$(realpath -m "${2:?new trial directory}")
world=$(cd "$(dirname "$0")/.." && pwd)
case "$trial/" in "$ref/"*|"$world/"*) echo 'Separate trial directory required' >&2; exit 1;; esac
exec 8<"$ref/lock"
flock -n -s 8 || { echo 'Reference still training. Leave it uninterrupted.' >&2; exit 1; }
( cd "$ref/src"; sha256sum -c --quiet ../frozen.sha256 )
[ -s "$ref/reports/110000.json" ] || { echo 'No matched reference' >&2; exit 1; }
if [ ! -e "$trial" ];then
 mkdir "$trial"
 cp -R "$ref/src" "$trial/src"
 cp "$world/"{sharpbench,pilotTune}.mjs "$trial/src/"
 cp "$world/audit/"{matchedPilot,settleTest,pilotReference,pilotWins}.mjs "$trial/src/audit/"
 (cd "$trial/src"; sha256sum game.js sharpbench.mjs pilotTune.mjs audit/{matchedPilot,settleTest,pilotReference,pilotWins}.mjs >../trial.sha256)
fi
cd "$trial/src"
exec 9>../trial.lock;flock -n 9
sha256sum -c --quiet ../trial.sha256
cmp game.js "$ref/src/game.js"
[ "$(node -p process.versions.node)" = 24.14.0 ] || { echo 'Use Node 24.14.0' >&2; exit 1; }
env -i PATH="$PATH" SHARP922=1 SCENS=all MATCHES=random:100 WINW=3 VARIED=1 OPP=mix WORKERS=1 NO_CHECKS=1 node sharpbench.mjs pilot-preflight "$ref/ledger"
# No builder, legacy start, or separate rule selection can leak in.
env -i PATH="$PATH" SHARP922=1 SCENS=all MATCHES=random:100 WINW=3 VARIED=1 OPP=mix WORKERS=4 RECYCLE=300 SNAP=../snap SNAPRATE=24 NO_CHECKS=1 node sharpbench.mjs tune 55 5 ../ledger | tee -a ../trial.log
node audit/matchedPilot.mjs "$ref/ledger" ../ledger ../review.json
