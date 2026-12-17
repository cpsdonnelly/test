set -u
fail=0
for t in equipment950 pir516 traits948 turn947 hulls946 recovery814 extra810 rejoin245 duel391 position916 career565 ranks439 orbit941 preview939 commit934 star877;do node audit/$t.mjs >/tmp/$t-947 2>&1 && echo PASS $t || { fail=1;tail -12 /tmp/$t-947 |cut -c1-155; };done
python3 audit/search942.py;exit $fail
