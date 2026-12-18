set -e
bash audit/combined1081.sh
for sc in fan70141 fan70211 fan30202;do SCENS=$sc MATCHES=random:1 WORKERS=2 GOALS940=1 GAMEDUMP=1 timeout 65 node sharpbench.mjs compare sharp sharp 1 bal;done
