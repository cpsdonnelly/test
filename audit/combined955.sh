set -u
d=$(mktemp -d /tmp/final951-XXXX);echo "$d";fail=0
for t in sails954 practice819 crew952 organ951 equipment950 pir516 traits948 turn947 hulls946 recovery814 extra810 rejoin245 duel391 duel183 duel208 duel132 position916 career565 ranks439 orbit941 preview939 commit934 star877 target528 brood239 attach412 cargo510 wing255 command365; do timeout 80 node audit/$t.mjs >$d/$t 2>&1 && echo PASS $t || { fail=1;echo FAIL $t;tail -15 $d/$t|cut -c1-160;};done
exit $fail
