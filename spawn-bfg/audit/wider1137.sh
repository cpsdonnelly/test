set -u
out=$(mktemp -d /tmp/wider1137.XXXXXX);echo $out;failed=0
for s in fan30202 fan70141 fan70211;do for agent in heur sharp;do
 echo $s $agent;SCENS=$s MATCHES=random:4 WORKERS=3 GAMEDUMP=1 GOALS940=1 timeout 180 node sharpbench.mjs compare $agent $agent 1 samples1137 >"$out/$s-$agent" 2>&1 || { echo FAILED;failed=1; };tail -c120 "$out/$s-$agent";done;done
exit $failed
