f=0
for n in bridge1105 duels990 duelbays1068 faction1055 belis1069 remaining968 restore1077 pirates1095 escort1093 hive971 sol1044 rocks1048 wing983 slots1082 lead1085 damage1086 relief1083 hunt1067 guidus1046 cadia1071 decks1072 search1075 clash1073 commands1066 markers1065 editor1056 recovery814 duel391 practice591 trophy568;do node audit/$n.mjs >/tmp/$n-1093.out 2>&1 && echo PASS $n || { echo FAIL $n;tail -c 850 /tmp/$n-1093.out;f=1; };done
exit $f
