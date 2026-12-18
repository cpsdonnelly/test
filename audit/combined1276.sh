set -e
for t in clash1276 worlds507 support504;do node audit/$t.mjs;done
bash audit/combined1273.sh
