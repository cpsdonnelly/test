set -u
fail=0
task(){ echo "$1";shift; "$@" || fail=1; }
task causal env CAUSAL_EPOCH=33 node audit/causal580.mjs /tmp/sweep815.1fKPAu/snaps
task boarding node audit/boarding162.mjs
task mods node --input-type=module -e 'import {boarding795} from "./audit/boarding795.mjs";import {readFileSync} from "node:fs";console.log(boarding795(readFileSync("game.js","utf8"),(n,e)=>{console.error(n,e);process.exitCode=1}))'
task labels env EPOCH=33 SAMPLE=10000 node audit/pilots558.mjs /tmp/sweep815.*/snaps/*.gz
task docks timeout 480 node audit/chaos220.mjs hard >/tmp/docks943.log 2>&1;tail -2 /tmp/docks943.log
exit $fail
