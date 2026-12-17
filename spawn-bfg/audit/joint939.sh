set -u
out=$(mktemp -d /tmp/joint939-XXXX);echo "$out";fail=0
for t in orbit941 replay323 replay406 preview939 commit934 practice819 position916 recovery814 extra810 career565 ranks439 duel208 duel391 rejoin245 dock210 dock297 docks399 dock556 crew184 crew265 fit253 bio467 factions203 orders257 orders465 orders589 field160 field339 field454 broodReload174 reload128 credit420 profiles860 fleet246 fleet256 command365 service256 service257 star877 escape920;do timeout 90 node audit/$t.mjs >"$out/$t" 2>&1 && echo PASS $t || { fail=1;echo FAIL $t;tail -18 "$out/$t"|cut -c1-160; };done
exit $fail
