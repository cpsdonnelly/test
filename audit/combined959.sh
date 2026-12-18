set -u
d=$(mktemp -d /tmp/hunt959-XXXX);echo $d
for n in hunt959 evac957 sails954 orbit941 rejoin123 trophy568 credit420 practice591 recovery814 duel391 replay406 arcs195 arcs598 bridge178 fire299 fire503 fire587 hulls280 hulls946 brood239 command365 orders465 crew952 tau205 species257;do timeout 30 node audit/$n.mjs >$d/$n 2>&1 && echo PASS $n || { echo FAIL $n;tail -c 350 $d/$n; };done
SCENS=fan30026 MATCHES=random:1 GAMEDUMP=1 WORKERS=2 timeout 26 node sharpbench.mjs compare heur heur 1 bal >$d/battle 2>&1;tail -c 950 $d/battle
