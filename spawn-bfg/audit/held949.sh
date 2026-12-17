set -eu
cd /tmp/sweep815.1fKPAu
for d in full846.*/data init846.*/data datascenario;do case $d in datascenario) net=netscenario;;*) net=netrules;;esac; echo $d;node learned/score566.mjs "$d" "$net/net.json"|tail -10;done
