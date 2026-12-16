set -eu
# 20k usable games required after validating both fleets. Never use the excluded earlier studies.
[ ! -e EXCLUDED.txt ]
node ../world/audit/output575.mjs snaps
SAMPLE=500 node ../world/audit/pilots558.mjs snaps/*.gz
sh ../world/audit/prepare560.sh
