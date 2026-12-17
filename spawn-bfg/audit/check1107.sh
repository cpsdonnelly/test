set -u
bash audit/batch1093.sh || exit 1
EPOCH=33 SAMPLE=10000 node audit/pilots558.mjs /tmp/sweep815.*/snaps/*.gz
for k in editor1043 relief1063 invalid989 commands1066 contact815;do node audit/$k.mjs >/tmp/$k.1107 2>&1 && echo PASS $k || tail -c500 /tmp/$k.1107;done
