set -u
f=0;d=$(mktemp -d /tmp/final985-XXXX);echo $d
for n in return992 patrol991 duels990 duel391 duel132 duel208 invalid989 bakka988 eligibility236 chance987 proteus564 round985 command287 command365 escort518 wing983 silent984 hive971 exit975 recon973 cross967 air981 d976 restore977 edit972 career565 recovery814 private394 rejoin123 rejoin245 credit420 contact815 practice591 trophy568 extra810;do timeout 35 node audit/$n.mjs >$d/$n 2>&1 && echo PASS $n || { echo FAIL $n;tail -c 550 $d/$n;f=1; };done;exit $f
