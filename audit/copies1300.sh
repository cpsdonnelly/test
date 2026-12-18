set -e
node --check online.js
node audit/starters1284.mjs
node audit/factions1279.mjs
node audit/queue1301.mjs
node audit/title1305.mjs
node audit/resume277.mjs
node --check game.js
node audit/enemy1306.mjs
