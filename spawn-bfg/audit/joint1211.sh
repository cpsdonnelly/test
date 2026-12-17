set -eu
node audit/resolve1211.mjs
for t in slot1147 return1148 relay1149;do node audit/$t.mjs;done
bash audit/combined1199.sh
