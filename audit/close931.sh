set -u
out=$(mktemp -d /tmp/end931-XXXX);echo "$out";fail=0
for t in practice819 position916 benefits129 brood173 brood239 broodReload174 field160 field339 field454 fit158 fit253 fit413 gift130 kabal342 ork123 ork325 ork328 refit281 profiles860 duel391 extra810;do timeout 120 node audit/$t.mjs >"$out/$t" 2>&1 && echo PASS $t || { fail=1;echo FAIL $t;tail -10 "$out/$t"|cut -c1-160; };done
(cd /tmp/sweep815.1fKPAu;for d in full846.*/data init846.*/data datascenario;do case $d in datascenario) net=netscenario;;*) net=netrules;;esac;node learned/score566.mjs "$d" "$net/net.json" >"$out/${net}$(basename $(dirname $d))" || exit 1;done) || fail=1
exit $fail
