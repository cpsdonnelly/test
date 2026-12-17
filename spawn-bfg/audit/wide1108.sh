set -u
f=0
for t in command287 command365 rejoin123 rejoin245 resume172 resume277 session109 campaign296 damage1086 recovery814 duels990 editor1043 editor1056 invalid989 contact815 trophy568 practice591;do timeout 30 node audit/$t.mjs >/tmp/$t.1108 2>&1 && { echo PASS $t;tail -c125 /tmp/$t.1108; } || { f=1;echo FAIL $t;tail -c400 /tmp/$t.1108; };done
exit $f
