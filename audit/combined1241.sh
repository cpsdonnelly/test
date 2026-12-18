set -u
f=0;d=$(mktemp -d);echo $d
for t in xr1241 traits948 faction1055; do node audit/$t.mjs >$d/$t 2>&1 && tail -4 $d/$t || { tail -c650 $d/$t;f=1; };done
for x in registry1236 campaign1232 priority1218; do bash audit/$x.sh >$d/$x 2>&1 && echo PASS $x || { grep -A5 FAIL $d/$x;tail -c300 $d/$x;f=1; };done;exit $f
