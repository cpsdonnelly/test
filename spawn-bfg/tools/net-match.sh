#!/usr/bin/env bash
# Does the learned evaluation play better than the hand-written one? Same tuned AI, fleets, dice and thinking time on
# both sides; only the judge at the end of the search differs. Every finished pair is saved: run it again to carry on.
#   tools/net-match.sh net.json OUTDIR            the main test, 400 pairs, then 150 on the missions the network never saw
#   PAIRS=8 HELD=4 tools/net-match.sh net.json OUTDIR   a quick look (says nothing about strength)
# To outlive a closed session:  setsid nohup tools/net-match.sh net.json OUTDIR > OUTDIR.log 2>&1 &
set -u
net=${1:?network file}; out=${2:?output folder}; cd "$(dirname "$0")/.." || exit 2
mkdir -p "$out"
export LEAF=$net SEARCH=${SEARCH:-6,2} HAND=${HAND:-7,2} VARIED=1 MATCHES=random:40 LIMITS="750 1000" SKIP_CRASHED=1 NO_CHECKS=1 WORKERS=${WORKERS:-3}
play() { # name pairs missions: the machine may stop a long job, so try again from the last saved pair
  for try in 1 2 3 4 5; do SCENS=$3 node sharpbench.mjs match "$2" "netmatch-$1" "$out/$1.ndjson" && return; sleep 5; done; return 1; }
play seen "${PAIRS:-400}" "fleet engage raid blockade chance ambush strike docks breaker domination rescue assault" || exit 1
play unseen "${HELD:-150}" "convoy hidden gauntlet rear mach" || exit 1
echo FINISHED
