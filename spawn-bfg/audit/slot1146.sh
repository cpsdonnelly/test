f=0
bash audit/group1120.sh >/tmp/g1146 2>&1 || { grep -A7 FAIL /tmp/g1146;f=1; }
for s in fan40005 fan90061;do SCENS=$s MATCHES=random:1 WORKERS=2 GAMEDUMP=1 GOALS940=1 timeout 60 node sharpbench.mjs compare sharp heur 1 slot1146 > /tmp/$s.1146 2>&1 || f=1; tail -c850 /tmp/$s.1146;done
exit $f
