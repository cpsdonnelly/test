set -eu
b=/tmp/sweep815.1fKPAu
for mode in rules scenario; do ALLOW_EMPTY_HOLDOUT=1 node learned/score566.mjs $b/data$mode $b/net$mode/net.json >/tmp/score1180$mode;cat /tmp/score1180$mode|tail -c590;done
