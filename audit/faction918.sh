set -u
out=$(mktemp -d /tmp/faction918-XXXX);echo "$out";fail=0
for t in escape920 orders257 orders465 orders589 field160 field339 field454 broodReload174 reload128 credit420 duel132 duel208 duel391 rejoin245 recovery814 position916 practice819 extra810 profiles860 fleet246 fleet256 prices212 command365;do timeout 100 node audit/$t.mjs >"$out/$t" 2>&1 && echo PASS $t || { echo FAIL $t;fail=1;tail -12 "$out/$t"|cut -c1-135; };done
python3 audit/frozen901.py;python3 audit/outstanding899.py |tail -13;python3 audit/results907.py
exit $fail
