set -u
out=$(mktemp -d);echo "$out";f=0
for t in guard1228 wing983 editor1222 editor1056 front1217;do node audit/$t.mjs >$out/$t 2>&1 && tail -1 $out/$t || { tail -c 750 $out/$t;f=1; };done
for t in consolidate1215 priority1218;do bash audit/$t.sh >$out/$t 2>&1 && echo PASS $t || { tail -c 650 $out/$t;f=1; };done
exit $f
