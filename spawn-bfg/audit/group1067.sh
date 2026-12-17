set -u
d=$(mktemp -d /tmp/solblade-XXXX);echo $d;f=0
for file in game.js corsairs1067.js online.js contacts.js fan678.js shock1044.js learned/rules-epoch.mjs;do node --check "$file" || f=1;done
for n in damage1086 lead1085 relief1083 slots1082 restore1077 search1075 clash1073 decks1072 commerce499 cadia1071 intercept1070 belis1069 duelbays1068 hunt1067 carrier1064 markers1065 commands1066 relief1063 annual1062 replay406 replay323 race1061 raid1060 sacred1059 carry1058 editor1056 faction1055 reserves285 orbit941 siege1053 crown1051 link1050 cent1049 rocks1048 sol1044 evac957 guidus1046 remaining968 editor1043 position916 behaviour1042 return992 patrol991 duels990 duel391 duel132 duel208 invalid989 bakka988 eligibility236 chance987 proteus564 round985 command287 command365 escort518 wing983 silent984 hive971 exit975 recon973 cross967 air981 attack980 d976 restore977 edit972 career565 recovery814 private394 rejoin123 rejoin245 credit420 contact815 practice591 trophy568 extra810;do args=(); if [[ $n == behaviour1042 ]];then args=(--strict);fi; timeout 45 node audit/$n.mjs "${args[@]}" >$d/$n 2>&1 && echo PASS $n || { echo FAIL $n;tail -c 1200 $d/$n;f=1; };done
for id in 70141 70211 30202 80506 50501 60002 60203 60003 30201 30511 90145 50401 80111 60502 60202 60503 50021 60016 60216;do SCENS=fan$id MATCHES=random:1 WORKERS=2 GAMEDUMP=1 timeout 65 node sharpbench.mjs compare heur heur 1 bal >$d/$id 2>&1 || { echo FAIL $id;f=1; };tail -c 670 $d/$id;done
base=/tmp/sweep815.1fKPAu
if [[ -d "$base/snaps" ]];then
sed '/^cd \$root/,$d' audit/close960.sh >$d/labels.sh
echo 'exit $fail' >>$d/labels.sh
CAUSAL_EPOCH=33 node audit/causal580.mjs $base/snaps >$d/causal 2>&1 && tail -c 390 $d/causal || { tail -c 390 $d/causal;f=1; }
bash $d/labels.sh >$d/labels 2>&1 && echo PASS frozen-splits || { echo FAIL frozen-splits;tail -c 550 $d/labels;f=1; }
else echo 'NOT RUN missing 815 volume'; f=1;fi
exit $f
