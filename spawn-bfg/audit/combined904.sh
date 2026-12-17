set -u
fail=0
out=$(mktemp -d /tmp/combined904-XXXX);echo "$out"
node --input-type=module -e 'import {boarding795} from "./audit/boarding795.mjs";import {readFileSync} from "node:fs";console.log("boarding",boarding795(readFileSync("game.js","utf8"),(n,e)=>{console.error(n,e);process.exitCode=1}))' || fail=1
for test in practice819 profiles860 cost870 fit158 fit253 fit413 bio467 brood173 brood239 ork123 ork325 ork328 tau205 navy383 navy396 chaos461 service256 service257 crew184 crew265 extra810;do timeout 150 node audit/$test.mjs >"$out/$test" 2>&1 && echo PASS $test || { tail -8 "$out/$test" |cut -c1-175;fail=1; };done
for mode in heur sharp;do timeout 230 env VARIED=1 GAMEDUMP=1 MATCHES=random:12 SCENS=fan80002 WORKERS=3 node sharpbench.mjs compare $mode $mode 1 bal >"$out/bal-fan80002-$mode-$mode.log" 2>&1 || { tail -10 "$out/bal-fan80002-$mode-$mode.log"|cut -c1-140;fail=1; };done
python3 audit/reconcile855.py "$out";exit $fail
