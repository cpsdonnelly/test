set -eu
bash audit/follow906.sh
node audit/recovery814.mjs
node audit/extra810.mjs
node audit/factions203.mjs
node audit/command365.mjs
node audit/prices212.mjs
python3 audit/results907.py
