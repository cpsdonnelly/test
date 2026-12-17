set -u
f=0
for t in cross967 glory961 titan965 hunt959 evac957 remaining968 break963 sails954 equipment950 organ951 rejoin245 rejoin123 private394 award915 contact815 practice591 edit972 yard970;do if test -f audit/$t.mjs;then node audit/$t.mjs >/tmp/g974$t 2>&1 && echo PASS $t || { tail -c 450 /tmp/g974$t;f=1; };fi;done
bash audit/run973.sh || f=1
exit $f
