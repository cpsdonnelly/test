f=0
for n in organs1178 tomb1160 prize1159 contact1152 sacred1059 deadline1150 allow1151;do node audit/$n.mjs || f=1;done
bash audit/group1148.sh || f=1
SCENS=fan10416 MATCHES=random:2 WORKERS=2 GAMEDUMP=1 timeout 90 node sharpbench.mjs compare heur heur 1 deadline1150 || f=1
exit $f
