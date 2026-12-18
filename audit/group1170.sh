set -eu
d=$(mktemp -d /tmp/mission1170.XXXXXX);echo "$d"
bash audit/group1150.sh >"$d/all" 2>&1 || { head -c800 "$d/all"; grep -A6 FAIL /tmp/g1146;exit 1; }
for s in fan30202 fan70211;do SCENS=$s MATCHES=random:3 WORKERS=3 GAMEDUMP=1 GOALS940=1 timeout 120 node sharpbench.mjs compare sharp sharp 1 test1170 >"$d/$s";grep '^GAME ' "$d/$s"|cut -c1-175;done
