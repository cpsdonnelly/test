set -eu
node --check game.js
node --check online.js
node audit/front1217.mjs
bash audit/group1222.sh
bash audit/faction978.sh
