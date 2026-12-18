f=0
for t in last1120 silent984;do node audit/$t.mjs && echo PASS $t || f=1;done
bash audit/group1110.sh || f=1
exit $f
