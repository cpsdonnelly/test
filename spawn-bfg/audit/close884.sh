set -u
out=$(mktemp -d /tmp/behaviour884-XXXX);echo "$out";failed=0
for test in chain114 resume277 duel183 crew184 crew265 service256 service257 fit158 fit253 fit413 muster253 factions203 refit281 bio467 brood173 brood239 broodReload174 chaos461 navy383 navy396 ork123 ork325 ork328 tau205 duel132 duel208 duel391 recovery814 practice819 star877 extra810;do
 if timeout 135 node audit/$test.mjs >"$out/$test" 2>&1;then echo PASS $test;else echo FAIL $test;tail -7 "$out/$test"|cut -c1-160;failed=1;fi
done
exit $failed
