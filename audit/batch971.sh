set -u
out=$(mktemp -d /tmp/hive-XXXX);echo $out;fail=0
for n in hive971 boarding795 titan965 remaining968 contact815 extra810 recovery814 duel391;do timeout 30 node audit/$n.mjs >$out/$n 2>&1 && echo PASS $n || { echo FAIL $n;tail -c 800 $out/$n;fail=1; };done
bash audit/finish970.sh || fail=1
SCENS=fan90026 MATCHES=random:1 WORKERS=2 GAMEDUMP=1 timeout 60 node sharpbench.mjs compare sharp heur 1 bal >$out/game 2>&1 || fail=1;tail -c 900 $out/game;exit $fail
