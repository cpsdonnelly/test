#!/usr/bin/env bash
set -u
bad=0
for name in campaignGraphs raiderSites campaignJourney front470 base278 camp206; do
  node audit/$name.mjs || bad=1
done
bash tools/check.sh || bad=1
exit $bad
