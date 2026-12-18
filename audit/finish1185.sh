set -eu
d=$(mktemp -d);echo $d
for s in fan30511 fan70141 fan90026 fan90061;do SCENS=$s MATCHES=random:2 WORKERS=2 GAMEDUMP=1 GOALS940=1 timeout 95 node sharpbench.mjs compare sharp heur 1 finish1185 >$d/$s 2>&1 || { tail -c500 $d/$s;exit 1; };grep '^GAME ' $d/$s|cut -c1-100;tail -1 $d/$s;done
