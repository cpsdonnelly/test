set -u
out=$(mktemp -d /tmp/combined903-XXXX);echo "$out";fail=0
for t in practice819 boarding795 cost870 profiles860 fit253 crew184 crew265 duel391 recovery814 extra810;do timeout 160 node audit/$t.mjs > "$out/$t" 2>&1 && echo PASS $t || { fail=1; tail -12 "$out/$t"|cut -c1-165; };done
head -c 320 "$out/cost870"
for x in fan90101 fan90105 fan50051 fan10102 fan10146 fan10141; do SCENS=$x MATCHES=random:1 WORKERS=1 timeout 120 node sharpbench.mjs compare sharp heur 1 fan || fail=1;done
(cd /tmp/sweep815.1fKPAu && for sub in init846.* full846.*;do echo "$sub";node learned/score566.mjs "$sub/data" netrules/net.json || exit 1;done) || fail=1
exit $fail
