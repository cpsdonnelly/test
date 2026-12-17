set -u
d=$(mktemp -d /tmp/cross849-XXXX);echo "$d";fail=0
for n in crew184 crew265 service256 service257 fit158 fit253 fit413 muster253 factions203 refit281 bio467 brood173 brood239 broodReload174 chaos461 navy383 navy396 ork123 ork325 ork328 tau205;do if timeout 150 node audit/$n.mjs >$d/$n 2>&1;then echo PASS $n;else echo FAIL $n;tail -10 $d/$n|cut -c1-145;fail=1;fi;done
export VARIED=1 WORKERS=2 GAMEDUMP=1 MATCHES=random:12 BATCH_PAIR_MS=120000
for n in 10141 10256 10061 10171 90056;do SCENS=fan$n node sharpbench.mjs compare heur heur 1 bal > "$d/bal-fan$n-heur-heur.log" 2>&1 || fail=1;done
python audit/flags817.py "$d";exit $fail
