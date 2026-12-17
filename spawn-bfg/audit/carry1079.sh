set -u
f=0
for n in belis1069 carry1058 siege1053 sacred1059 restore1077 decks1072 search1075 clash1073 commands1066 markers1065 editor1056 recovery814 duel391 practice591 trophy568;do node audit/$n.mjs >/tmp/$n-1079.out 2>&1 && echo PASS $n || { echo FAIL $n;tail -c 850 /tmp/$n-1079.out;f=1; };done
exit $f
