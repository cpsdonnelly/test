set -u
out=$(mktemp -d /tmp/editor970-XXXX);echo $out;fail=0
for n in yard970 profiles860 roles251 equipment950 reserves285 prices212 helm586 placement543 preview939 commit934 orbit941 practice819 position916 contact815 factions203 private394 rejoin245 rejoin123 crew952;do node audit/$n.mjs >$out/$n 2>&1 && echo PASS $n || { echo FAIL $n;head -c 670 $out/$n;fail=1; };done
head -c 180 $out/yard970;exit $fail
