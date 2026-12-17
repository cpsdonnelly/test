set -u
out=$(mktemp -d /tmp/glory-XXXX);echo $out;fail=0
for n in cross967 titan965 break963 guard359 guard400 guard415 limits184 limits253 limits553 reserves285 orbital571 wing255 wing275 track388 flag576 command365 repair469 brood173 helm586 glory961 hunt959 invalid552 eligibility236 cost870 fit158 fit253 fit413 muster253 fleet246 fleet256 profiles860 hulls946 placement543 practice819 orbit941 sails954 evac957 commit934 preview939 position916 recovery814 extra810 rejoin123 rejoin245 private394 career565 trophy568 practice591;do timeout 25 node audit/$n.mjs >$out/$n 2>&1 && echo PASS $n || { echo FAIL $n;tail -c 400 $out/$n;fail=1; };done
node audit/ord603.mjs /tmp/sweep815.1fKPAu/snaps || fail=1
SCENS=fan30031 MATCHES=random:1 WORKERS=2 GAMEDUMP=1 timeout 30 node sharpbench.mjs compare heur heur 1 bal >$out/game 2>&1 || fail=1;tail -c 530 $out/game;exit $fail
