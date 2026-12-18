set -u
d=$(mktemp -d /tmp/evac957-XXXX);echo $d
for t in evac957 sails954 orbit941 practice819 placement543 replay323 replay406 species257 crew184 escort175 escort518 factions203 lord401 lords403 marks428 ork123 ork325 ork328 warp283 refit281 orders257 broodReload174 duel391 extra810 career565 position916 recovery814;do node audit/$t.mjs >$d/$t 2>&1 && echo PASS $t || { echo FAIL $t;tail -10 $d/$t|cut -c1-150; };done
for c in fan30016 fan30511;do SCENS=$c MATCHES=random:1 VARIED=1 GOALS940=1 GAMEDUMP=1 WORKERS=1 timeout 65 node sharpbench.mjs compare heur heur 1 bal >$d/$c 2>&1;tail -c500 $d/$c;done
